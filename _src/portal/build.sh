#!/bin/sh
# PØRTAL Studio → studio/ → joaovianadop.com/studio (Supabase BlackCat, esquema "studio").
# Desde 16 out 2026 o Studio tem o seu próprio código (esta pasta). O byGrain (_src/bygrain) fica parado.
set -e
cd "$(dirname "$0")"
# as peças das versões anteriores ficam (ver keep-assets.mjs): uma página aberta antes da atualização não fica em branco
PREV=$(mktemp -d)
[ -d ../../studio/assets ] && cp -p ../../studio/assets/* "$PREV"/ 2>/dev/null || true
npx vite build --mode studio
node keep-assets.mjs "$PREV" ../../studio/assets
rm -rf "$PREV"
