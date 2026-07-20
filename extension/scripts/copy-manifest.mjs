/**
 * Copy the extension manifest from public/ to dist/.
 *
 * Vite doesn't copy non-asset files from public/ by default — it only
 * copies files referenced from the HTML entry. The manifest is
 * referenced from the manifest's own "name" field, not from HTML, so
 * Vite doesn't know to copy it. This script handles it explicitly.
 */
import { copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

const src = path.join(root, 'public/manifest.json');
const dst = path.join(root, 'dist/manifest.json');

await mkdir(path.dirname(dst), { recursive: true });
await copyFile(src, dst);
console.info(`[forest] copied ${path.relative(root, src)} → ${path.relative(root, dst)}`);
