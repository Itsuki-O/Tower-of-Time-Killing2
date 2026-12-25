#!/bin/sh
# ビルドしてリポジトリ直下(GitHub Pages の公開場所)へ配置する。テスト版(テストパネル付き)は test/ に置き、絵やデータは本番と共有する
set -e
cd "$(dirname "$0")"
npx tsc --noEmit
npx vite build
npx vite build --mode test --base /Tower-of-Time-Killing2/ --outDir dist-test --emptyOutDir
cd ..
rm -rf assets sprites sprites_hd ui_hd ui_px ui_px2 snd field data pets ui index.html music.html version.json test icons manifest.webmanifest manifest-test.webmanifest
cp -r game/dist/* .
mkdir -p test && cp game/test_only/*.html test/ && cp game/dist-test/index.html test/index.html && cp -r game/dist-test/assets/* assets/
