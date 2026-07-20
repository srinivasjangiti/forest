/**
 * Tiny static server for the E2E test fixture.
 *
 * The companion is a Chrome extension that only runs on URLs matching
 * the manifest's `matches` patterns. The fixture page is served on
 * localhost so the content script runs against it. The localhost
 * pattern is included in the manifest for dev/test only — it should
 * be removed before submitting to the Chrome Web Store.
 */
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, '..', '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

const port = Number(process.env.FOREST_TEST_PORT ?? 4733);
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', `http://localhost:${port}`);
    const rel = url.pathname === '/' ? '/fixture.html' : url.pathname;
    const filePath = path.join(root, 'tests/e2e', rel);
    const data = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] ?? 'application/octet-stream' });
    res.end(data);
  } catch (err) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end(`Not found: ${req.url}\n${err.message}`);
  }
});

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.info(`[forest test server] http://localhost:${port}/fixture.html`);
});
