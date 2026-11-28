#!/usr/bin/env node
// Bundles src/* into a single portable zero-dependency offline HTML file: shane-sheets.html
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.join(__dirname, 'src');

let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(srcDir, 'styles.css'), 'utf8');
const scripts = ['strokes.js', 'illustrations.js', 'worksheets.js', 'app.js']
  .map((f) => `/* ===== ${f} ===== */\n` + fs.readFileSync(path.join(srcDir, f), 'utf8'))
  .join('\n\n');

// Inline CSS
html = html.replace(
  '<link rel="stylesheet" href="styles.css" />',
  `<style>\n${css}\n</style>`
);

// Replace external script tags with single inline script
html = html.replace(
  /<script src="strokes\.js"><\/script>\s*<script src="illustrations\.js"><\/script>\s*<script src="worksheets\.js"><\/script>\s*<script src="app\.js"><\/script>/,
  () => `<script>\n${scripts}\n</script>`
);

const outFile = path.join(__dirname, 'shane-sheets.html');
const indexOut = path.join(__dirname, 'index.html');
fs.writeFileSync(outFile, html, 'utf8');
fs.writeFileSync(indexOut, html, 'utf8');
console.log(`Built portable app: ${outFile} + ${indexOut} (${(html.length / 1024).toFixed(1)} KB)`);
