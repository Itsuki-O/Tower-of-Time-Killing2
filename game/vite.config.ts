import { defineConfig } from 'vite';
import { writeFileSync, mkdirSync } from 'fs';
// ビルドごとに番号を振り、version.json に書き出す(遊んでいる人へ更新を知らせるため)
const BUILD = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
export default defineConfig({ base: './', define: { __BUILD__: JSON.stringify(BUILD) },
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 },
  plugins: [{ name: 'version-file', apply: 'build', closeBundle() { mkdirSync('dist', { recursive: true }); writeFileSync('dist/version.json', JSON.stringify({ build: BUILD })); } }] });
