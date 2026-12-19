#!/bin/sh
# Cérebro → cerebro/ → joaovianadop.com/cerebro (não mexe no Studio).
set -e
cd "$(dirname "$0")"
npx vite build --config vite.cerebro.config.js
