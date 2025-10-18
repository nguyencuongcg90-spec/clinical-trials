#!/bin/bash
set -e

echo "🔧 Initializing Clinical Trials Contract..."
echo ""

cd "$(dirname "$0")/.."

if [ ! -f ".env" ]; then
    echo "❌ Error: .env file not found!"
    echo "Run ./scripts/03_deploy.sh first"
    exit 1
fi

source .env

if [ -z "$CONTRACT_ID" ]; then
    echo "❌ Error: CONTRACT_ID not found in .env"
    exit 1
fi

ADMIN_ADDRESS=$(stellar keys address default)

echo "📋 Contract ID: $CONTRACT_ID"
echo "👤 Admin Address: $ADMIN_ADDRESS"
echo ""

echo "🚀 Initializing contract..."
stellar contract invoke \
    --id "$CONTRACT_ID" \
    --source-account default \
    --network testnet \
    -- \
    initialize \
    --admin "$ADMIN_ADDRESS"

echo ""
echo "✅ Contract initialized successfully!"
echo ""
echo "Admin: $ADMIN_ADDRESS"
echo ""
echo "Next steps:"
echo "  1. Run ./scripts/05_register_institution.sh to register institutions"
echo "  2. Run ./scripts/06_create_trial.sh to create a clinical trial"
