#!/bin/sh
# ビルドしてリポジトリ直下(GitHub Pages の公開場所)へ配置する
set -e
cd "$(dirname "$0")"
npx tsc --noEmit
npx vite build
cd ..
rm -rf assets sprites field data index.html
cp -r game/dist/* .
