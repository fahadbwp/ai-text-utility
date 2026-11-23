import { serializeStructuredData } from "@/lib/structuredData";
import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail, MessageSquare, Bug, Wrench, HelpCircle, ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | AI Text Utility",
  description:
    "Get in touch with the AI Text Utility team for developer support, edge-case bug reports, feature suggestions, and inquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact AI Text Utility - Support & Feedback",
    description: "Get in touch with the AI Text Utility team for developer support, edge-case bug reports, feature suggestions, and inquiries.",
    url: "/contact",
    siteName: "AI Text Utility",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Contact AI Text Utility" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "Contact AI Text Utility - Support & Feedback",
    description: "Get in touch with the AI Text Utility team for developer support, edge-case bug reports, feature suggestions, and inquiries.",
  },
};

export default function ContactPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ai-text-utility.vercel.app";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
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
        name: "Contact Us",
        item: `${baseUrl}/contact`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(breadcrumbSchema) }}
      />

      <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 space-y-10 text-slate-600 dark:text-slate-300">
        {/* Navigation */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-semibold">
            <Mail size={14} />
            Support &amp; Community Feedback
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Contact AI Text Utility
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-3xl">
            Have a question about browser-based data processing, encountered an unexpected parsing bug on an exotic text string, or want to suggest a new text manipulation utility? We welcome direct feedback from developers, writers, and users worldwide.
          </p>
        </div>

        {/* Contact Channels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 border border-blue-500/20">
                <Mail size={18} />
              </div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">General Support</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                For general questions, guidance on browser-side execution, or website feedback.
              </p>
            </div>
            <a
              href="mailto:fahadsaleembwp@gmail.com?subject=AI%20Text%20Utility%20-%20General%20Support"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 transition-colors shadow-2xs text-center"
            >
              Contact Support
            </a>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600 dark:text-rose-400 border border-rose-500/20">
                <Bug size={18} />
              </div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Bug &amp; Edge Cases</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Spotted an unexpected output, regex failure, or crash on a specific text string?
              </p>
            </div>
            <a
              href="mailto:fahadsaleembwp@gmail.com?subject=AI%20Text%20Utility%20-%20Bug%20Report"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-medium bg-rose-600 hover:bg-rose-700 text-white transition-colors shadow-2xs text-center"
            >
              Report a Bug
            </a>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <Wrench size={18} />
              </div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">Feature Requests</h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                Need a particular cipher, regex helper, or format converter added to the suite?
              </p>
            </div>
            <a
              href="mailto:fahadsaleembwp@gmail.com?subject=AI%20Text%20Utility%20-%20Feature%20Request"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-2xs text-center"
            >
              Request a Feature
            </a>
          </div>
        </div>

        {/* Detailed Guidelines & In-Browser Troubleshooting */}
        <div className="space-y-8 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              How to Submit an Effective Bug Report
            </h2>
            <p>
              To help us diagnose and fix edge cases swiftly, please include the following diagnostic details when emailing a bug report:
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside pl-1">
              <li><strong>The Tool Name &amp; URL:</strong> E.g. <code className="font-mono text-xs">/tools/unix-timestamp</code> or <code className="font-mono text-xs">/tools/pdf-to-word</code>.</li>
              <li><strong>Input Sample:</strong> A minimal reproducing string, sample snippet, or non-confidential sample file.</li>
              <li><strong>Expected vs. Actual Output:</strong> What you expected the tool to return versus the exact error message or output received.</li>
              <li><strong>Environment Details:</strong> Your web browser name and version (e.g. Chrome 124, Safari 17, Firefox 125) and operating system (Windows, macOS, Linux, iOS, Android).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Quick Troubleshooting Before Contacting Us
            </h2>
            <p>
              Because our tools execute client-side inside your web browser, unexpected issues can occasionally be caused by local browser environment settings:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1.5 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">1. Browser Extensions:</span>
                <p className="text-slate-500 dark:text-zinc-400">
                  Aggressive script-blocking or autofill extensions can occasionally disrupt local Web Workers. Test the page in a private or incognito window to verify.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 space-y-1.5 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">2. File Size Boundaries:</span>
                <p className="text-slate-500 dark:text-zinc-400">
                  Document converters (PDF to Word, PDF Merger) enforce a strict 25 MB browser safety limit to prevent tab memory crashes. Ensure your document is within bounds.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Response Times &amp; Communication Policy
            </h2>
            <p>
              We typically review incoming bug reports and inquiries within <strong>24 to 48 business hours</strong>. All communications are received directly by the engineering team at <a href="mailto:fahadsaleembwp@gmail.com" className="text-blue-600 dark:text-blue-400 font-semibold underline underline-offset-2">fahadsaleembwp@gmail.com</a>.
            </p>
            <p>
              <strong>Privacy Commitment:</strong> We strictly respect your privacy. We never sell, share, rent, or monetize email addresses, correspondence, or submitted attachments. We do not subscribe you to promotional marketing lists or automated newsletters.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
