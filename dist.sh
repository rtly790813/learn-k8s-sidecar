#!/bin/bash

echo "移除舊的 dist 資料夾（如果存在）..."
rm -rf dist

echo "建立資料夾 dist 和 dist/.next..."
mkdir -p dist dist/.next   

# Copy the necessary files to the dist directory
echo "複製 .next/standalone 到 dist..."
cp -r .next/standalone dist

echo "複製 .next/public 到 dist..."
cp -r public dist

echo "複製 .next/static 到 dist/.next..."
cp -r .next/static dist/.next

echo "所有步驟完成！"