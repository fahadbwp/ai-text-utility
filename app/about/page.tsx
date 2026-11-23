import { serializeStructuredData } from "@/lib/structuredData";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Cpu, Zap, Lock, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | AI Text Utility",
  description:
    "Learn about AI Text Utility's mission to provide fast, private, browser-native text tools and AI writing assistants with zero server storage.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About AI Text Utility - Fast, Private Text Tools",
    description: "Learn about AI Text Utility's mission to provide fast, private, browser-native text tools and AI writing assistants with zero server storage.",
    url: "/about",
    siteName: "AI Text Utility",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "About AI Text Utility" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "About AI Text Utility - Fast, Private Text Tools",
    description: "Learn about AI Text Utility's mission to provide fast, private, browser-native text tools and AI writing assistants with zero server storage.",
  },
};

export default function AboutPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ai-text-utility.vercel.app";
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${baseUrl}/about` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(breadcrumbSchema) }} />
      <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 space-y-10 text-slate-600 dark:text-slate-300">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
          <ArrowLeft size={14} /> Back to All Tools
        </Link>

        <header className="border-b border-slate-200 dark:border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 text-xs font-medium">
            <ShieldCheck size={14} className="text-blue-600 dark:text-blue-400" /> Our Architecture &amp; Privacy Model
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">About AI Text Utility</h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
            AI Text Utility is an independent web application engineered for writers, software developers, students, and everyday internet users who need fast, dependable text and document processing without privacy compromises or account registration gates.
          </p>
        </header>

        {/* Core Architecture Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Lock size={16} />
            </div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">100% Client-Side Computing</h2>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              Over 50 core utilities—including word counting, regex testing, JSON formatting, case conversion, line deduplication, and document conversion—execute entirely inside your browser memory with zero backend transmission.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Zap size={16} />
            </div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Zero Sign-Up or Paywalls</h2>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              Every utility is immediately available without creating an account, entering an email address, or accepting subscription trials. You paste your text, get your result, and copy it in one click.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Cpu size={16} />
            </div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Transparent AI Isolation</h2>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              AI-assisted rewriters are clearly segregated from local tools. When explicitly invoked, text is sent securely to our backend endpoint and forwarded to Google Gemini API over encrypted HTTPS, with zero database storage.
            </p>
          </div>
        </div>

        {/* Detailed Narrative Sections */}
        <div className="space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Why We Built This Platform</h2>
            <p>
              Everyday text operations should be instantaneous and predictable. Unfortunately, many text utility websites on the internet today wrap simple string operations in bloated pages cluttered with intrusive popups, deceptive download buttons, mandatory newsletter sign-ups, or artificial file conversion queues.
            </p>
            <p>
              AI Text Utility was built around a straightforward engineering philosophy: deliver clean, high-performance utilities that run directly on modern web technologies. By leveraging Web Workers, WebAssembly, the Web Cryptography API, and the HTML5 Canvas, modern browsers have more than enough computing power to parse code, convert formats, and analyze documents locally.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">How Client-Side Local Processing Works</h2>
            <p>
              When you use any of our standard utilities—such as our <Link href="/tools/word-counter" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Word Counter</Link>, <Link href="/tools/json-formatter" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">JSON Formatter</Link>, <Link href="/tools/diff-checker" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Diff Checker</Link>, <Link href="/tools/unix-timestamp" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Unix Timestamp Converter</Link>, or <Link href="/tools/pdf-to-word" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">PDF to Word Converter</Link>—your text or document is processed strictly in your local device&apos;s RAM.
            </p>
            <p>
              No network payload containing your input data is sent to our web servers. For PDF and document conversions, libraries like <code className="font-mono text-xs">pdfjs-dist</code> and <code className="font-mono text-xs">docx</code> operate entirely in background browser worker threads. Because your files never touch a remote filesystem or database, there is zero risk of data leakage, credential theft, or unauthorized surveillance.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">How AI-Powered Magic Tools Operate</h2>
            <p>
              For creative rewriting and linguistic refinement, we provide a dedicated suite of AI Magic tools, such as <Link href="/tools/ai-professional" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Make Text Professional</Link> and AI Summarizer. Because state-of-the-art language models cannot execute inside a lightweight browser environment, these tools operate via a secured proxy architecture:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside pl-1">
              <li>You explicitly click &quot;Run AI Rewriter&quot; or trigger an AI action; no text is sent automatically.</li>
              <li>Your browser transmits the requested passage over encrypted HTTPS to our server-side API endpoint (<code className="font-mono text-xs">/api/ai</code>).</li>
              <li>Our server communicates directly with the Google Gemini API using secure server-side environment variables, ensuring API credentials are never exposed in browser source code.</li>
              <li>We enforce sliding-window rate limiting to prevent denial-of-service abuse and DDoS attacks.</li>
              <li><strong>Zero Database Storage:</strong> Our application does not store, log, or persist user-submitted prompts or AI-generated outputs in any database. Once the response streams back to your tab, the server discards the payload immediately.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">Editorial Standards &amp; Educational Depth</h2>
            <p>
              In addition to interactive software widgets, every tool landing page features original, human-written editorial guides explaining common real-world workflows, syntax rules, security best practices, and honest edge-case limitations. Whether you are learning how POSIX epoch timestamps handle the Year 2038 rollover, how classical frequency analysis cracks substitution ciphers, or what PDF formatting primitives convert cleanly into Word DOCX XML, we believe understanding how a tool works is just as valuable as the tool itself.
            </p>
          </section>

          <section className="p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/40 space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Questions, Suggestions, or Bug Reports?</h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
              We continually refine and expand our utility catalog based on user feedback and developer edge cases. If you find an unusual input string that produces unexpected output, or if you would like to recommend a new string manipulation tool, please visit our <Link href="/contact" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">Contact Page</Link> or reach out directly by email.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
