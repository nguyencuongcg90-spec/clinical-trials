#!/bin/bash
set -e

echo "🏗️  Building Clinical Trials Smart Contract..."
echo ""

cd "$(dirname "$0")/../contracts/clinical-trials"

echo "📦 Building contract..."
stellar contract build

echo ""
echo "✅ Build complete!"
echo ""

WASM_FILE="../../target/wasm32-unknown-unknown/release/clinical_trials.wasm"
if [ -f "$WASM_FILE" ]; then
    SIZE=$(wc -c < "$WASM_FILE")
    echo "📊 Contract size: $SIZE bytes"
    echo ""
    echo "Next step: Run ./scripts/02_optimize.sh"
else
    echo "⚠️  WASM file not found"
fi
