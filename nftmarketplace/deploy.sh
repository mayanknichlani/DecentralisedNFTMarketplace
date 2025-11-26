# Quick Start Script - Run This!

echo "🚀 Starting NFT Marketplace Deployment"
echo ""

# Step 1: Check if hardhat node is running
if ! curl -s http://127.0.0.1:8545 > /dev/null 2>&1; then
    echo "❌ Hardhat node is not running!"
    echo ""
    echo "📋 Start hardhat node in a separate terminal:"
    echo "   cd /Users/eeshanonweb/nftmarketplace"
    echo "   npx hardhat node"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo "✅ Hardhat node is running"
echo ""

# Step 2: Deploy contract
echo "📦 Deploying NFT Marketplace contract..."
npx hardhat run scripts/deploy.js --network localhost

echo ""
echo "🎉 Deployment complete!"
echo ""
echo "📝 Don't forget to:"
echo "1. Copy the contract address shown above"
echo "2. Update app.js line 14 with the contract address"
echo "3. Run: npm start"
echo "4. Open http://localhost:8000"
