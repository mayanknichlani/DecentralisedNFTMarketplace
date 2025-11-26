# NFT Marketplace Deployment Guide

## 🎯 Recommended: Deploy with Remix IDE (No Setup Required!)

This is the easiest way to deploy your contract without needing Hardhat or Node.js upgrades.

### Step-by-Step Remix Deployment

1. **Open Remix**
   - Go to [https://remix.ethereum.org](https://remix.ethereum.org)

2. **Create the Contract File**
   - In the File Explorer (left sidebar), create a new file: `NFTMarketplace.sol`
   - Copy the entire contents of your local `NFTMarketplace.sol` file and paste it into Remix

3. **Install OpenZeppelin**
   - Remix will automatically detect the imports
   - Alternatively, you can manually install:
     - Click on the "Plugin Manager" icon
     - Search for "OpenZeppelin" and activate it
     - Or Remix will auto-download the dependencies when you compile

4. **Compile the Contract**
   - Click on the "Solidity Compiler" icon (3rd icon in left sidebar)
   - Select compiler version: `0.8.20` or higher
   - Click "Compile NFTMarketplace.sol"
   - Ensure there are no errors

5. **Connect MetaMask**
   - Click on the "Deploy & Run Transactions" icon (4th icon)
   - In the "Environment" dropdown, select **"Injected Provider - MetaMask"**
   - MetaMask will pop up - approve the connection
   - Make sure MetaMask is connected to your desired network (e.g., Sepolia testnet)

6. **Deploy the Contract**
   - Ensure "NFTMarketplace" is selected in the contract dropdown
   - Click the orange "Deploy" button
   - MetaMask will ask you to confirm - approve the transaction
   - Wait for the transaction to be mined (usually 10-30 seconds)

7. **Copy the Contract Address**
   - Once deployed, you'll see the contract under "Deployed Contracts"
   - Click the copy icon next to the contract address
   - **Save this address!** You'll need it for the frontend

8. **Update Your Frontend**
   - Open `app.js` in your code editor
   - Find line 14: `const CONTRACT_ADDRESS = "0x0000..."`
   - Replace with your actual deployed contract address
   - Save the file

9. **Run the dApp**
   - Open `index.html` in your browser
   - Click "Connect Wallet"
   - Start minting and trading NFTs!

---

## 🔧 Alternative: Fix Hardhat Setup (For Advanced Users)

If you want to use Hardhat, you need to upgrade Node.js or create a manual config.

### Option A: Upgrade Node.js (Recommended)

```bash
# Install nvm (Node Version Manager) if you don't have it
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Install Node.js 22 LTS
nvm install 22
nvm use 22

# Verify version
node --version  # Should show v22.x.x

# Now run hardhat init
npx hardhat init
```

### Option B: Use Hardhat with Current Node (May Work)

Create the config file manually:

1. I'll create a `hardhat.config.js` for you
2. Copy your contract to `contracts/` directory
3. Copy deployment script to `scripts/` directory
4. Try deploying

---

## 📝 Quick Reference

### Testnet Options

| Network | RPC URL | Chain ID | Faucet |
|---------|---------|----------|--------|
| **Sepolia** | https://sepolia.infura.io/v3/YOUR_KEY | 11155111 | https://sepoliafaucet.com |
| **Goerli** | https://goerli.infura.io/v3/YOUR_KEY | 5 | https://goerliafaucet.com |
| **Mumbai** | https://rpc-mumbai.maticvigil.com | 80001 | https://faucet.polygon.technology |

### Get Test ETH

1. Go to a faucet (links above)
2. Enter your wallet address
3. Request test ETH
4. Wait a few minutes for it to arrive

---

## ✅ After Deployment Checklist

- [ ] Contract deployed to testnet
- [ ] Contract address copied
- [ ] `app.js` updated with contract address (line 14)
- [ ] MetaMask connected to same network as contract
- [ ] Test ETH in wallet for gas fees
- [ ] `index.html` opened in browser
- [ ] Wallet connected successfully
- [ ] First NFT minted successfully

---

## 🚨 Troubleshooting

**Error: "Please install MetaMask"**
- Install MetaMask browser extension
- Refresh the page

**Error: "Failed to connect wallet"**
- Ensure MetaMask is unlocked
- Try clicking "Connect Wallet" again
- Check browser console for detailed errors

**Transaction Fails**
- Ensure you have enough test ETH for gas
- Check you're on the correct network
- Try increasing gas limit in MetaMask

**NFTs Don't Appear**
- Wait a few seconds after minting
- Refresh the tab
- Check the transaction on block explorer (e.g., https://sepolia.etherscan.io)

---

## 🎉 Success!

Once deployed, your contract address will look like:
```
0x1234567890abcdef1234567890abcdef12345678
```

Update `app.js` line 14 to:
```javascript
const CONTRACT_ADDRESS = "0x1234567890abcdef1234567890abcdef12345678";
```

Then open `index.html` and start creating NFTs! 🚀
