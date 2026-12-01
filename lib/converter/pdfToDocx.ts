import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { Document, Paragraph, TextRun, Packer } from "docx";

// Set worker path resolving from installed package with fallback to public/
if (typeof window !== "undefined") {
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
      "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
      import.meta.url
    ).toString();
  } catch {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  }
}

export interface PdfToDocxProgress {
  stage: string;
  percent: number;
  currentPage?: number;
  totalPages?: number;
}

export interface PdfConversionResult {
  blob: Blob;
  pageCount: number;
  wordCount: number;
  charCount: number;
}

export class ScannedPdfError extends Error {
  constructor(
    message: string = "This PDF appears to be a scanned image without a digital text layer. Browser-based conversion requires selectable digital text."
  ) {
    super(message);
    this.name = "ScannedPdfError";
  }
}

export class ConversionCancelledError extends Error {
  constructor(message: string = "Conversion was cancelled by the user.") {
    super(message);
    this.name = "ConversionCancelledError";
  }
}

interface ExtractedFragment {
  x: number;
  y: number;
  width: number;
  fontSize: number;
  text: string;
  isBold: boolean;
  dir: string;
}

interface ExtractedLine {
  y: number;
  fragments: ExtractedFragment[];
}

/**
 * Converts a digital, selectable-text PDF File or ArrayBuffer into an editable Word (.docx) document
 * completely inside the user's browser with zero server uploads.
 */
export async function convertPdfToDocx(
  fileOrBuffer: File | ArrayBuffer,
  onProgress?: (progress: PdfToDocxProgress) => void,
  signal?: AbortSignal
): Promise<PdfConversionResult> {
  if (signal?.aborted) {
    throw new ConversionCancelledError();
  }

  onProgress?.({ stage: "Reading PDF document...", percent: 5 });

  const arrayBuffer =
    fileOrBuffer instanceof File ? await fileOrBuffer.arrayBuffer() : fileOrBuffer;

  if (signal?.aborted) {
    throw new ConversionCancelledError();
  }

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(arrayBuffer),
    cMapUrl: "/pdfjs/cmaps/",
    cMapPacked: true,
    standardFontDataUrl: "/pdfjs/standard_fonts/",
    wasmUrl: "/pdfjs/wasm/",
    useSystemFonts: true,
  });

  let pdfDoc: import("pdfjs-dist/types/src/display/api").PDFDocumentProxy;
  try {
    pdfDoc = await loadingTask.promise;
  } catch (err: unknown) {
    const errorObj = err as { name?: string; message?: string };
    if (errorObj?.name === "PasswordException") {
      throw new Error("This PDF is password-protected. Please remove the password before converting.");
    }
    if (errorObj?.name === "InvalidPDFException") {
      throw new Error("Invalid or corrupted PDF file.");
    }
    throw err;
  }

  const numPages = pdfDoc.numPages;

  if (numPages === 0) {
    throw new Error("The PDF document contains no pages.");
  }

  let totalTextItemsCount = 0;
  let totalWords = 0;
  let totalChars = 0;
  const docParagraphs: Paragraph[] = [];

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    if (signal?.aborted) {
      throw new ConversionCancelledError();
    }

    const currentPercent = 10 + Math.round((pageNum / numPages) * 70);
    onProgress?.({
      stage: `Extracting page ${pageNum} of ${numPages}...`,
      percent: currentPercent,
      currentPage: pageNum,
      totalPages: numPages,
    });

    const page = await pdfDoc.getPage(pageNum);
    const textContent = await page.getTextContent();

    // Filter valid text items
    const items = textContent.items.filter(
      (item): item is import("pdfjs-dist/types/src/display/api").TextItem => "str" in item
    );

    const nonBlankFragments: ExtractedFragment[] = [];

    for (const item of items) {
      if (!item.str || item.str.trim().length === 0) continue;

      totalChars += item.str.length;
      totalWords += item.str.trim().split(/\s+/).filter(Boolean).length;
      totalTextItemsCount++;

      // Font size from transform matrix or item.height
      const fontSize =
        Math.abs(item.transform[3]) ||
        Math.abs(item.transform[0]) ||
        item.height ||
        11;
      const x = item.transform[4];
      const y = item.transform[5];
      const width = item.width || 0;

      // Bold detection from textContent.styles[item.fontName].fontFamily
      const style = textContent.styles?.[item.fontName];
      const fontFamily = style?.fontFamily || "";
      const isBold =
        /bold|black|heavy|semibold/i.test(fontFamily) ||
        /bold|black|heavy|semibold/i.test(item.fontName || "");

      nonBlankFragments.push({
        x,
        y,
        width,
        fontSize,
        text: item.str,
        isBold,
        dir: item.dir || "ltr",
      });
    }

    // Group items into lines using vertical Y coordinate tolerance (fontSize * 0.45)
    const lines: ExtractedLine[] = [];

    for (const frag of nonBlankFragments) {
      const tolerance = frag.fontSize * 0.45;
      const matchingLine = lines.find((l) => Math.abs(l.y - frag.y) <= tolerance);
      if (matchingLine) {
        matchingLine.fragments.push(frag);
      } else {
        lines.push({ y: frag.y, fragments: [frag] });
      }
    }

    // Sort lines descending by Y (PDF Y=0 is bottom of page)
    lines.sort((a, b) => b.y - a.y);

    lines.forEach((line, lineIdx) => {
      if (line.fragments.length === 0) return;

      // RTL detection: majority of fragments have dir === "rtl"
      const rtlCount = line.fragments.filter((f) => f.dir === "rtl").length;
      const isRtlLine = rtlCount > line.fragments.length / 2;

      // Sort fragments on each line: right-to-left for RTL, left-to-right for LTR
      if (isRtlLine) {
        line.fragments.sort((a, b) => b.x - a.x);
      } else {
        line.fragments.sort((a, b) => a.x - b.x);
      }

      // Assemble line fragments with intelligent spacing
      // Insert space only when gap > fontSize * 0.15, collapsing consecutive spaces
      let assembledLineText = "";
      const runsData: { text: string; isBold: boolean; fontSize: number }[] = [];

      for (let i = 0; i < line.fragments.length; i++) {
        const curr = line.fragments[i];
        let prefix = "";

        if (i > 0) {
          const prev = line.fragments[i - 1];
          let gap = 0;
          if (isRtlLine) {
            gap = prev.x - (curr.x + curr.width);
          } else {
            gap = curr.x - (prev.x + prev.width);
          }

          const threshold = curr.fontSize * 0.15;
          if (
            gap > threshold &&
            !prev.text.endsWith(" ") &&
            !curr.text.startsWith(" ")
          ) {
            prefix = " ";
          }
        }

        const fragmentText = prefix + curr.text;
        assembledLineText += fragmentText;

        const lastRun = runsData[runsData.length - 1];
        if (lastRun && lastRun.isBold === curr.isBold) {
          lastRun.text += fragmentText;
        } else {
          runsData.push({
            text: fragmentText,
            isBold: curr.isBold,
            fontSize: curr.fontSize,
          });
        }
      }

      const cleanLineText = assembledLineText.replace(/\s{2,}/g, " ").trim();
      if (!cleanLineText) return;

      const maxFontSize = Math.max(...line.fragments.map((f) => f.fontSize));
      const minFontSize = Math.min(...line.fragments.map((f) => f.fontSize));
      const allBold = line.fragments.every((f) => f.isBold);
      const hasBold = line.fragments.some((f) => f.isBold);
      const isShortLine = cleanLineText.length < 60;
      const isHeading =
        maxFontSize > 15 || (isShortLine && allBold && minFontSize > 11);

      const textRuns: TextRun[] = runsData.map((run) => {
        const cleanRunText = run.text.replace(/\s{2,}/g, " ");
        return new TextRun({
          text: cleanRunText,
          bold: isHeading || hasBold || run.isBold,
          size: isHeading ? 28 : 22, // 14pt or 11pt
          font: "Arial",
          ...(isRtlLine ? { rightToLeft: true } : {}),
        });
      });

      docParagraphs.push(
        new Paragraph({
          children: textRuns,
          spacing: { after: 120, before: isHeading ? 200 : 0 },
          pageBreakBefore: pageNum > 1 && lineIdx === 0,
          ...(isRtlLine ? { bidirectional: true } : {}),
        })
      );
    });

    // If page had no extractable text lines
    if (lines.length === 0) {
      docParagraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `[Page ${pageNum} - No selectable text detected]`,
              italics: true,
              size: 20,
            }),
          ],
          pageBreakBefore: pageNum > 1,
        })
      );
    }
  }

  // Scanned PDF detection: if the document yielded 0 text items across all pages
  if (totalTextItemsCount === 0) {
    throw new ScannedPdfError();
  }

  if (signal?.aborted) {
    throw new ConversionCancelledError();
  }

  onProgress?.({ stage: "Packaging Word document...", percent: 90 });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children:
          docParagraphs.length > 0
            ? docParagraphs
            : [
                new Paragraph({
                  children: [new TextRun({ text: "Empty document", italics: true })],
                }),
              ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);

  if (signal?.aborted) {
    throw new ConversionCancelledError();
  }

  onProgress?.({ stage: "Complete!", percent: 100 });

  return {
    blob,
    pageCount: numPages,
    wordCount: totalWords,
    charCount: totalChars,
  };
}
