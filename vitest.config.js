import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';

const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url));

// Covers the standalone Plaid IAV reference implementation under plaid/ and
// the composable toast pattern under toast/.
//
// `@ds/vue` isn't a real dependency here, so it's aliased to a local stub
// (see plaid/tests/stubs/ds-vue.js). The `ui` entry is aliased to its source
// so toast specs exercise the same import path consumers use without needing
// a build first.
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@ds/vue': fromRoot('./plaid/tests/stubs/ds-vue.js'),
      '@darthsaul/vue-component-library-ui': fromRoot('./ui/src/index.js'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['plaid/**/*.spec.js', 'toast/**/*.spec.js'],
  },
});
