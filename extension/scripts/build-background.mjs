/**
 * Build the background service worker.
 *
 * The content script is built by the main Vite config (vite.config.ts).
 * The background service worker is a small, import-free script — we
 * build it with esbuild directly so we can target ESM (the manifest
 * declares `"type": "module"` for the service worker) without having
 * to maintain a second Vite config.
 *
 * If the background ever grows imports (e.g., shared types with the
 * content script), this script can be updated to bundle them.
 */
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..');

await build({
  entryPoints: [path.join(root, 'src/background/index.ts')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'chrome114',
  outfile: path.join(root, 'dist/background.js'),
  sourcemap: true,
  logLevel: 'info',
});
