// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://timanovsergey9-crypto.github.io',
  base: '/greensill',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
