#!/bin/bash
set -e

echo "⚡ Optimizing Clinical Trials Contract..."
echo ""

cd "$(dirname "$0")/.."

WASM_FILE="target/wasm32v1-none/release/clinical_trials.wasm"

if [ ! -f "$WASM_FILE" ]; then
    # Try alternate location
    WASM_FILE="target/wasm32-unknown-unknown/release/clinical_trials.wasm"
fi

if [ ! -f "$WASM_FILE" ]; then
    echo "❌ Error: Contract not built yet!"
    echo "Run ./scripts/01_build.sh first"
    exit 1
fi

ORIGINAL_SIZE=$(wc -c < "$WASM_FILE")
echo "📊 Original size: $ORIGINAL_SIZE bytes"

echo "🔧 Running stellar contract optimize..."
stellar contract optimize --wasm "$WASM_FILE"

OPTIMIZED_SIZE=$(wc -c < "$WASM_FILE")
SAVED=$((ORIGINAL_SIZE - OPTIMIZED_SIZE))
PERCENT=$(awk "BEGIN {printf \"%.1f\", ($SAVED / $ORIGINAL_SIZE) * 100}")

echo ""
echo "✅ Optimization complete!"
echo "📊 Optimized size: $OPTIMIZED_SIZE bytes"
echo "💾 Saved: $SAVED bytes ($PERCENT%)"
echo ""
echo "Next step: Run ./scripts/03_deploy.sh"
