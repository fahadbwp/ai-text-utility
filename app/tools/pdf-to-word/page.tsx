import { serializeStructuredData } from "@/lib/structuredData";
import { Metadata } from "next";
import Link from "next/link";
import { DocumentConverterTool } from "@/components/tools/DocumentConverterTool";
import { FileText, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "PDF to Word Converter – Free, No Sign-Up, No Upload",
  description: "Convert PDF to editable Word (.docx) free. No sign-up, no email, no upload: it runs in your browser so your file never leaves your device.",
  keywords: [
    "pdf to word",
    "pdf to docx converter",
    "convert pdf to word free",
    "free pdf to word converter online",
    "private pdf to docx",
    "browser pdf to word",
    "client-side pdf converter",
  ],
  alternates: {
    canonical: "/tools/pdf-to-word",
  },
  openGraph: {
    title: "PDF to Word Converter – Free, No Sign-Up, No Upload",
    description: "Convert PDF to editable Word (.docx) free. No sign-up, no email, no upload: it runs in your browser so your file never leaves your device.",
    url: "/tools/pdf-to-word",
    siteName: "AI Text Utility",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "PDF to Word Converter Online Free - 100% Private Browser Tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "PDF to Word Converter – Free, No Sign-Up, No Upload",
    description: "Convert PDF to editable Word (.docx) free. No sign-up, no email, no upload: it runs in your browser so your file never leaves your device.",
  },
};

export default function PdfToWordPage() {
  const baseUrl =
    (process.env.NEXT_PUBLIC_SITE_URL || "https://ai-text-utility.vercel.app").replace(/\/+$/, "");
  const canonicalUrl = `${baseUrl}/tools/pdf-to-word`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${canonicalUrl}#webapp`,
        name: "AI Text Utility - PDF to Word Converter",
        url: canonicalUrl,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Free and secure in-browser PDF to Word (.docx) document conversion without server uploads.",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "PDF to Word",
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(structuredData),
        }}
      />

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Tool Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>100% Private • Local Browser Execution</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
            Free Online PDF to Word Converter
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Convert digital, selectable PDFs into editable Microsoft Word (.docx) documents directly inside your browser. No server uploads, no privacy compromises.
          </p>
        </div>

        {/* Converter Workspace */}
        <DocumentConverterTool mode="pdf-to-word" />

        {/* Educational Content & How It Works */}
        <div className="space-y-10 pt-6 border-t border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-300">
          {/* Section 1: How It Works */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 mb-4">
              How to Convert PDF to Word Online
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2">
                <div className="w-7 h-7 rounded-md bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold flex items-center justify-center text-xs">
                  1
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">Select Digital PDF</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  Drag and drop any standard digital PDF up to 25 MB into the upload zone above.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2">
                <div className="w-7 h-7 rounded-md bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold flex items-center justify-center text-xs">
                  2
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">In-Browser Processing</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  Our Web Worker engine parses digital glyphs and builds OpenXML Word structures in memory.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2">
                <div className="w-7 h-7 rounded-md bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold flex items-center justify-center text-xs">
                  3
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">Download .docx</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                  Download your editable Word document instantly and open it in Microsoft Word or Google Docs.
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: PDF to Word without email or sign-up & Free without trial */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              PDF to Word without email or sign-up
            </h2>
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs space-y-3 text-xs sm:text-sm leading-relaxed">
              <p>
                Most online PDF services force you to enter an email address, wait in an artificial server queue, or create a customer account before letting you download your converted document. We believe converting a file should be as simple as opening a desktop tool.
              </p>
              <p>
                With AI Text Utility, you get genuine <strong>PDF to Word without email or sign-up</strong>. There are no registration forms, no marketing newsletters to opt out of, and no subscription traps. You drop your PDF, your browser converts it, and your editable <code className="font-mono text-xs">.docx</code> file is ready to download immediately. Need to combine multiple documents before converting? Merge them in seconds with our <Link href="/tools/pdf-merger" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">PDF Merger</Link>.
              </p>
            </div>
          </section>

          {/* Section 3: Free PDF to Word, no trial */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              Free PDF to Word, no trial
            </h2>
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs space-y-3 text-xs sm:text-sm leading-relaxed">
              <p>
                Many &quot;free&quot; document converters online are actually timed trial versions that watermark your pages, limit you to two conversions per day, or demand credit card details after page two.
              </p>
              <p>
                This tool is completely <strong>Free PDF to Word, no trial</strong>. Because all computations run client-side inside your own web browser utilizing your device&apos;s CPU rather than expensive remote server clusters, we have zero server conversion costs. That allows us to keep this service permanently free, unlimited, and free of hidden subscription gates. Need to strip styling from web text? Use our <Link href="/tools/strip-html-tags" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Strip HTML Tags</Link> utility.
              </p>
            </div>
          </section>

          {/* Section 4: Is it really private? */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight flex items-center gap-2">
              <ShieldCheck className="text-blue-600 dark:text-blue-400" size={24} />
              Is it really private?
            </h2>
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs space-y-3 text-xs sm:text-sm leading-relaxed">
              <p>
                Yes. When you use conventional converter websites, your confidential PDF (containing financial records, legal contracts, or medical files) is transmitted over the internet to a third-party server, stored in temporary disk storage, and processed by backend software.
              </p>
              <p>
                Our converter uses an entirely different architecture: <strong>100% client-side Web Worker execution</strong>. When you select a PDF, the file is read directly into your browser&apos;s memory as an ArrayBuffer. The <code className="font-mono text-xs">pdfjs-dist</code> library extracts text glyphs locally, and the <code className="font-mono text-xs">docx</code> library packages them into OpenXML Word format in memory. <strong>Your file is never uploaded to our servers, never logged, and never seen by anyone else.</strong> Once you close the tab, the memory is cleared.
              </p>
            </div>
          </section>

          {/* Section 5: Honest What Converts Well and What Doesn't */}
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              What Converts Well and What Doesn&apos;t (Honest Fidelity Guide)
            </h2>
            <div className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-xs space-y-4 text-xs sm:text-sm leading-relaxed">
              <p>
                To help you decide if this browser converter fits your workflow, here is an honest technical breakdown of what our client-side engine supports and its current limitations:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-2">
                  <h3 className="font-bold text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-1.5">
                    <CheckCircle2 size={15} /> What Converts Exceptionally Well:
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-300 list-disc list-inside">
                    <li>Digital PDFs with selectable text (contracts, reports, essays).</li>
                    <li>Paragraph structure, line breaks, and page break separations.</li>
                    <li>Headings detected via font-size heuristics (&gt;13pt).</li>
                    <li>Bold weights extracted from font metadata.</li>
                    <li>Standard single-column and linear document layouts.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-2">
                  <h3 className="font-bold text-amber-800 dark:text-amber-300 text-xs flex items-center gap-1.5">
                    <AlertCircle size={15} /> What Doesn&apos;t Convert (Current Limits):
                  </h3>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-zinc-300 list-disc list-inside">
                    <li><strong>Scanned (image-only) PDFs:</strong> Requires server OCR, which we omit to preserve privacy.</li>
                    <li><strong>Complex magazine multi-column grids:</strong> Text may extract sequentially line-by-line.</li>
                    <li><strong>Table cell border grids:</strong> Tabular data extracts as aligned text, not native Word table XML.</li>
                    <li><strong>Embedded vector graphics &amp; photos:</strong> Images are not currently imported into the DOCX.</li>
                    <li><strong>Custom embedded fonts:</strong> Text is standardized into clean, universally supported Arial font.</li>
                  </ul>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Need to convert Markdown text into formatted HTML documents? Explore our <Link href="/tools/markdown-to-html" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Markdown to HTML Converter</Link>.
              </p>
            </div>
          </section>

          {/* Section 6: Spanish Section (Convertir PDF a Word gratis, sin registro) */}
          <section lang="es" className="space-y-4 p-6 rounded-2xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-zinc-800">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
              Convertir PDF a Word gratis, sin registro
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Nuestra herramienta le permite <strong>convertir PDF a Word gratis, sin registro</strong> ni necesidad de proporcionar su correo electrónico. Toda la conversión de documentos digitales a formato editable DOCX se realiza directamente en su navegador web mediante Web Workers locales. Sus archivos confidenciales nunca se transfieren a servidores externos, garantizando una privacidad del 100% y descargas inmediatas.
            </p>

            <div className="space-y-3 pt-2 border-t border-slate-200/80 dark:border-zinc-800">
              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                  ¿Este convertidor de PDF a Word es totalmente gratuito?
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  Sí, es 100% gratuito, sin límites de páginas, sin marcas de agua y sin necesidad de crear una cuenta o suscripción.
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                  ¿Mis documentos PDF se suben a algún servidor?
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                  No. El proceso de extracción y generación del documento Word se realiza completamente en la memoria de su navegador. Sus datos nunca salen de su dispositivo.
                </p>
              </div>
            </div>
          </section>

          {/* Contextual Links */}
          <div className="p-5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-zinc-100 text-sm mb-1">
                Need to convert Word to PDF instead?
              </h3>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Use our companion browser tool to export DOCX documents back to standardized PDF format.
              </p>
            </div>
            <Link
              href="/tools/word-to-pdf"
              className="py-2 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-medium transition-colors shrink-0 inline-flex items-center gap-1.5"
            >
              <span>Word to PDF Converter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* FAQs */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              <details className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 transition-all">
                <summary className="font-semibold text-sm text-slate-900 dark:text-slate-100 cursor-pointer list-none flex items-center justify-between">
                  <span>Is this PDF to Word converter completely free?</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Yes, this tool is 100% free with no account creation, no subscription fees, and no daily limits.
                </p>
              </details>

              <details className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 transition-all">
                <summary className="font-semibold text-sm text-slate-900 dark:text-slate-100 cursor-pointer list-none flex items-center justify-between">
                  <span>Are my PDF documents uploaded to your servers?</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  No. All conversion is executed 100% client-side inside your browser's memory using JavaScript and Web Workers. Your files never touch our servers.
                </p>
              </details>

              <details className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 transition-all">
                <summary className="font-semibold text-sm text-slate-900 dark:text-slate-100 cursor-pointer list-none flex items-center justify-between">
                  <span>Can I convert scanned (image-only) PDFs?</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  No. This tool requires digital, selectable-text PDFs. Scanned image-only PDFs require server-side OCR processing, which is intentionally excluded to ensure your files stay strictly on your device.
                </p>
              </details>

              <details className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 transition-all">
                <summary className="font-semibold text-sm text-slate-900 dark:text-slate-100 cursor-pointer list-none flex items-center justify-between">
                  <span>What formatting survives during PDF to Word conversion?</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Digital text, paragraph order, headings, and bold weights are extracted into an editable DOCX. Complex multi-column magazine layouts or advanced tables may require minor post-editing.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
