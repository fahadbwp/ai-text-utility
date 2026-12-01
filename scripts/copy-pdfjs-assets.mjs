import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const pdfjsDistDir = path.join(rootDir, "node_modules", "pdfjs-dist");
const publicDir = path.join(rootDir, "public");
const publicPdfjsDir = path.join(publicDir, "pdfjs");

if (!fs.existsSync(pdfjsDistDir)) {
  console.warn("[copy-pdfjs-assets] node_modules/pdfjs-dist not found, skipping.");
  process.exit(0);
}

// Ensure public directories exist
fs.mkdirSync(publicPdfjsDir, { recursive: true });

// Copy cmaps
const cmapsSrc = path.join(pdfjsDistDir, "cmaps");
const cmapsDest = path.join(publicPdfjsDir, "cmaps");
if (fs.existsSync(cmapsSrc)) {
  fs.cpSync(cmapsSrc, cmapsDest, { recursive: true });
  console.log(`[copy-pdfjs-assets] Copied cmaps to ${cmapsDest}`);
}

// Copy standard_fonts
const fontsSrc = path.join(pdfjsDistDir, "standard_fonts");
const fontsDest = path.join(publicPdfjsDir, "standard_fonts");
if (fs.existsSync(fontsSrc)) {
  fs.cpSync(fontsSrc, fontsDest, { recursive: true });
  console.log(`[copy-pdfjs-assets] Copied standard_fonts to ${fontsDest}`);
}

// Copy wasm
const wasmSrc = path.join(pdfjsDistDir, "wasm");
const wasmDest = path.join(publicPdfjsDir, "wasm");
if (fs.existsSync(wasmSrc)) {
  fs.cpSync(wasmSrc, wasmDest, { recursive: true });
  console.log(`[copy-pdfjs-assets] Copied wasm to ${wasmDest}`);
}

// Copy worker to public/pdf.worker.min.mjs
const workerSrc = path.join(pdfjsDistDir, "legacy", "build", "pdf.worker.min.mjs");
const workerDest = path.join(publicDir, "pdf.worker.min.mjs");
if (fs.existsSync(workerSrc)) {
  fs.copyFileSync(workerSrc, workerDest);
  console.log(`[copy-pdfjs-assets] Copied worker to ${workerDest}`);
}

console.log("[copy-pdfjs-assets] All pdfjs assets copied successfully.");
