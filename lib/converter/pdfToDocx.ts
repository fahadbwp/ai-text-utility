import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";
import { Document, Paragraph, TextRun, Packer, ImageRun, TabStopType } from "docx";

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
  isItalic: boolean;
  dir: string;
}

interface ExtractedLine {
  y: number;
  fragments: ExtractedFragment[];
}

const MARGIN_TWIPS = 720; // 0.5 inch margins to preserve 1-page compact layouts

function clampHalfPoints(pt: number): number {
  const hp = Math.round(pt * 2);
  return Math.max(14, Math.min(72, hp));
}

async function extractPageImages(
  page: import("pdfjs-dist/types/src/display/api").PDFPageProxy
): Promise<Paragraph[]> {
  if (typeof document === "undefined") return [];

  const imageParagraphs: Paragraph[] = [];
  try {
    const opList = await page.getOperatorList();
    const seen = new Set<string>();

    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      if (fn !== pdfjsLib.OPS.paintImageXObject && fn !== pdfjsLib.OPS.paintInlineImageXObject) {
        continue;
      }

      const args = opList.argsArray[i];
      const imgObj = fn === pdfjsLib.OPS.paintImageXObject ? await new Promise<unknown>((resolve) => {
        const name = args?.[0];
        if (!name || seen.has(name)) return resolve(null);
        seen.add(name);
        try {
          page.objs.get(name, (obj: unknown) => resolve(obj));
        } catch {
          resolve(null);
        }
      }) : args?.[0];

      if (!imgObj || typeof imgObj !== "object") continue;
      const img = imgObj as { width?: number; height?: number; data?: Uint8ClampedArray; bitmap?: ImageBitmap };
      const w = img.width || 0;
      const h = img.height || 0;
      if (w < 16 || h < 16) continue; // skip tiny 1px spacer/mask artifacts

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) continue;

      if (img.bitmap) {
        ctx.drawImage(img.bitmap, 0, 0);
      } else if (img.data && img.data.length === w * h * 4) {
        ctx.putImageData(new ImageData(new Uint8ClampedArray(img.data), w, h), 0, 0);
      } else if (img.data && img.data.length === w * h * 3) {
        const rgba = new Uint8ClampedArray(w * h * 4);
        for (let p = 0, q = 0; p < img.data.length; p += 3, q += 4) {
          rgba[q] = img.data[p];
          rgba[q + 1] = img.data[p + 1];
          rgba[q + 2] = img.data[p + 2];
          rgba[q + 3] = 255;
        }
        ctx.putImageData(new ImageData(rgba, w, h), 0, 0);
      } else {
        continue;
      }

      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
      if (!blob) continue;

      const bytes = new Uint8Array(await blob.arrayBuffer());
      const maxDisplayW = 140;
      const scale = w > maxDisplayW ? maxDisplayW / w : 1;

      imageParagraphs.push(
        new Paragraph({
          children: [
            new ImageRun({
              data: bytes,
              transformation: {
                width: Math.round(w * scale),
                height: Math.round(h * scale),
              },
              type: "png",
            }),
          ],
          spacing: { after: 80 },
        })
      );
    }
  } catch {
    // Gracefully ignore image extraction errors on unsupported PDFs
  }
  return imageParagraphs;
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
  let pageWidthTwips = 11906; // A4 default
  let pageHeightTwips = 16838;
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
    if (pageNum === 1) {
      const vp = page.getViewport({ scale: 1 });
      if (vp.width > 0 && vp.height > 0) {
        pageWidthTwips = Math.round(vp.width * 20);
        pageHeightTwips = Math.round(vp.height * 20);
      }
    }

    const printableWidthTwips = Math.max(4000, pageWidthTwips - MARGIN_TWIPS * 2);
    const imageParagraphs = await extractPageImages(page);
    const textContent = await page.getTextContent();

    const items = textContent.items.filter(
      (item): item is import("pdfjs-dist/types/src/display/api").TextItem => "str" in item
    );

    const nonBlankFragments: ExtractedFragment[] = [];

    for (const item of items) {
      if (!item.str || item.str.trim().length === 0) continue;

      totalChars += item.str.length;
      totalWords += item.str.trim().split(/\s+/).filter(Boolean).length;
      totalTextItemsCount++;

      const fontSize =
        Math.abs(item.transform[3]) ||
        Math.abs(item.transform[0]) ||
        item.height ||
        10.5;
      const x = item.transform[4];
      const y = item.transform[5];
      const width = item.width || 0;

      const style = textContent.styles?.[item.fontName];
      const fontFamily = style?.fontFamily || "";
      const isBold =
        /bold|black|heavy|semibold/i.test(fontFamily) ||
        /bold|black|heavy|semibold/i.test(item.fontName || "");
      const isItalic =
        /italic|oblique/i.test(fontFamily) ||
        /italic|oblique/i.test(item.fontName || "");

      nonBlankFragments.push({
        x,
        y,
        width,
        fontSize,
        text: item.str,
        isBold,
        isItalic,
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

    if (imageParagraphs.length > 0) {
      docParagraphs.push(...imageParagraphs);
    }

    lines.forEach((line, lineIdx) => {
      if (line.fragments.length === 0) return;

      const rtlCount = line.fragments.filter((f) => f.dir === "rtl").length;
      const isRtlLine = rtlCount > line.fragments.length / 2;

      if (isRtlLine) {
        line.fragments.sort((a, b) => b.x - a.x);
      } else {
        line.fragments.sort((a, b) => a.x - b.x);
      }

      let assembledLineText = "";
      let hasRightTab = false;
      const runsData: { text: string; isBold: boolean; isItalic: boolean; fontSize: number }[] = [];

      for (let i = 0; i < line.fragments.length; i++) {
        const curr = line.fragments[i];
        let prefix = "";

        if (i > 0) {
          const prev = line.fragments[i - 1];
          const gap = isRtlLine
            ? prev.x - (curr.x + curr.width)
            : curr.x - (prev.x + prev.width);

          if (!isRtlLine && !hasRightTab && gap > curr.fontSize * 4) {
            prefix = "\t";
            hasRightTab = true;
          } else if (
            gap > curr.fontSize * 0.15 &&
            !prev.text.endsWith(" ") &&
            !curr.text.startsWith(" ")
          ) {
            prefix = " ";
          }
        }

        const fragmentText = prefix + curr.text;
        assembledLineText += fragmentText;

        const lastRun = runsData[runsData.length - 1];
        if (
          lastRun &&
          lastRun.isBold === curr.isBold &&
          lastRun.isItalic === curr.isItalic &&
          Math.abs(lastRun.fontSize - curr.fontSize) < 0.8
        ) {
          lastRun.text += fragmentText;
        } else {
          runsData.push({
            text: fragmentText,
            isBold: curr.isBold,
            isItalic: curr.isItalic,
            fontSize: curr.fontSize,
          });
        }
      }

      const cleanLineText = assembledLineText.replace(/ {2,}/g, " ").trim();
      if (!cleanLineText) return;

      const maxFontSize = Math.max(...line.fragments.map((f) => f.fontSize));
      const minFontSize = Math.min(...line.fragments.map((f) => f.fontSize));
      const allBold = line.fragments.every((f) => f.isBold);
      const isShortLine = cleanLineText.length < 60;
      const isHeading =
        maxFontSize > 15 || (isShortLine && allBold && minFontSize > 11);

      const isBullet = /^[•\-*▪◦]\s+/.test(cleanLineText);

      // Compute vertical spacing from previous line in twips
      let spaceBeforeTwips = isHeading ? 100 : 0;
      if (lineIdx > 0) {
        const gapPt = Math.max(0, lines[lineIdx - 1].y - line.y - maxFontSize);
        if (gapPt > 4) {
          spaceBeforeTwips = Math.min(200, Math.round(gapPt * 12));
        }
      }

      const textRuns: TextRun[] = runsData.map((run) => {
        const cleanRunText = run.text.replace(/ {2,}/g, " ");
        return new TextRun({
          text: cleanRunText,
          bold: isHeading || run.isBold,
          italics: run.isItalic,
          size: clampHalfPoints(run.fontSize),
          font: "Arial",
          ...(isRtlLine ? { rightToLeft: true } : {}),
        });
      });

      docParagraphs.push(
        new Paragraph({
          children: textRuns,
          spacing: { before: spaceBeforeTwips, after: 40, line: 240 },
          ...(isBullet ? { indent: { left: 360, hanging: 180 } } : {}),
          ...(hasRightTab
            ? {
                tabStops: [
                  {
                    type: TabStopType.RIGHT,
                    position: printableWidthTwips,
                  },
                ],
              }
            : {}),
          pageBreakBefore: pageNum > 1 && lineIdx === 0,
          ...(isRtlLine ? { bidirectional: true } : {}),
        })
      );
    });

    if (lines.length === 0 && imageParagraphs.length === 0) {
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
        properties: {
          page: {
            size: {
              width: pageWidthTwips,
              height: pageHeightTwips,
            },
            margin: {
              top: MARGIN_TWIPS,
              right: MARGIN_TWIPS,
              bottom: MARGIN_TWIPS,
              left: MARGIN_TWIPS,
            },
          },
        },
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
