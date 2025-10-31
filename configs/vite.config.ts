import { defineConfig } from 'vite'
import { resolve } from 'path';
import dts from 'vite-plugin-dts';
import { nodePolyfills } from 'vite-plugin-node-polyfills';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    dts({
        include: [resolve(__dirname, '../lib')],
        tsconfigPath: resolve(__dirname, './tsconfig.json'),
    //   insertTypesEntry: true,
    //   include: [resolve(__dirname, '../lib/index.ts')]
    }),
    nodePolyfills(),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, '../lib/index.ts'),
      name: 'bcash-parse',
      formats: ['es', 'umd'],
      fileName: (format) => `index.${format}.js`
    }
  }
})
