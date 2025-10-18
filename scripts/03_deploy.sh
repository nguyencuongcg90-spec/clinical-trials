#!/bin/bash
set -e

NETWORK="testnet"
SOURCE_ACCOUNT="${1:-default}"

echo "🚀 Deploying Clinical Trials Contract to Stellar Testnet..."
echo ""

cd "$(dirname "$0")/.."

WASM_FILE="target/wasm32v1-none/release/clinical_trials.wasm"

if [ ! -f "$WASM_FILE" ]; then
    # Try alternate location  
    WASM_FILE="target/wasm32-unknown-unknown/release/clinical_trials.wasm"
fi

if [ ! -f "$WASM_FILE" ]; then
    echo "❌ Error: Optimized contract not found!"
    echo "Run ./scripts/01_build.sh and ./scripts/02_optimize.sh first"
    exit 1
fi

echo "🌐 Network: $NETWORK"
echo "👤 Source Account: $SOURCE_ACCOUNT"
echo ""

echo "📤 Deploying contract..."
CONTRACT_ID=$(stellar contract deploy \
    --wasm "$WASM_FILE" \
    --source-account "$SOURCE_ACCOUNT" \
    --network "$NETWORK")

echo ""
echo "✅ Contract deployed successfully!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📋 Contract ID:"
echo "   $CONTRACT_ID"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Save to .env file
cat > .env << EOF
# Clinical Trials Smart Contract Configuration
# Generated on $(date)

CONTRACT_ID=$CONTRACT_ID
NETWORK=$NETWORK
NETWORK_PASSPHRASE=Test SDF Network ; September 2015
RPC_URL=https://soroban-testnet.stellar.org
EOF

echo "💾 Configuration saved to .env file"
echo ""
echo "🔍 View on Stellar Expert:"
echo "   https://stellar.expert/explorer/testnet/contract/$CONTRACT_ID"
echo ""
echo "Next step: Run ./scripts/04_initialize.sh"
