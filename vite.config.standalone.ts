import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: [
    svelte({
      exclude: /\.wc\.svelte$/ as any,
      compilerOptions: {
        customElement: false
      }
    }),
    svelte({
      include: /\.wc\.svelte$/ as any,
      compilerOptions: {
        customElement: true
      }
    }),
  ],
  resolve: {
    dedupe: ['svelte'],
    alias: {
      $lib: 'src/lib',
    },
  },
  rollupOptions: {
    output: {
      inlineDynamicImports: false,
      chunkFileNames: "[name].js",
      manualChunks: { 'svelte': ["svelte"] },
    },
  },
  build: {
    minify: mode === 'production',
    sourcemap: mode !== 'production' ? 'inline' : false,
    target: 'es2017',
    lib: {
      entry: 'src/lib/published/index.svelte.ts',
      name: 'Next',
      fileName: (format) => `next.${format}.js`,
      formats: ['umd'],
    },
    outDir: '.svelte-kit/web-components',
  },
}));
