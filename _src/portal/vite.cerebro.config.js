import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Cérebro → joaovianadop.com/cerebro/ (pasta cerebro/ na raiz do repositório). Página à parte do Studio:
// só reutiliza o código desta pasta (src/cerebro*.js). Construir com: sh _src/portal/build-cerebro.sh
export default defineConfig({
  root: resolve(__dirname, 'cerebro'),
  base: '/cerebro/',
  publicDir: false,
  build: { outDir: resolve(__dirname, '../../cerebro'), emptyOutDir: true },
});
