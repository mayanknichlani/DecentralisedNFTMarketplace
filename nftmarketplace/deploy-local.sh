#!/bin/bash

echo "🔧 Activating Node.js 22 and deploying..."
echo ""

# Activate Node 22
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

nvm use 22

echo "Current Node version:"
node --version

echo ""
echo "📦 Deploying contract to localhost..."
npx hardhat run scripts/deploy.js --network localhost

echo ""
echo "✅ Deployment complete!"
echo "Copy the contract address above and update app.js line 14"
