import { defineConfig } from 'vite';
import { resolve } from 'node:path';

/**
 * Vite configuration for the Forest browser extension.
 *
 * The companion is built as a single content-script IIFE that defines
 * the <forest-companion> custom element and injects it onto the page.
 * No popup, no options page, no background UI — the companion is the
 * entire user-facing surface (per the constitution: one forest, never
 * multiple widgets).
 */
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    minify: false, // keep readable for now; minify at packaging time
    sourcemap: true,
    rollupOptions: {
      input: resolve(__dirname, 'src/content/index.ts'),
      output: {
        entryFileNames: 'content.js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    exclude: ['tests/e2e/**'],
  },
});
