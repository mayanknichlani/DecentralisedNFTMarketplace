# ✅ READY TO DEPLOY - Quick Start Guide

Your NFT Marketplace is **100% ready**! Just follow these simple steps:

---

## 🚀 Deploy in 3 Steps

### Step 1: Stop the Old Hardhat Node

The hardhat node you started earlier needs to be restarted because we switched versions.

1. Find the terminal window running `npx hardhat node`
2. Press `Ctrl+C` to stop it

### Step 2: Start Fresh Hardhat Node

In that same terminal (or a new one):

```bash
cd /Users/eeshanonweb/nftmarketplace
npx hardhat node
```

✅ You'll see 20 test accounts with addresses and private keys  
✅ Leave this terminal running - don't close it!

### Step 3: Deploy the Contract

Open a **NEW** terminal window:

```bash
cd /Users/eeshanonweb/nftmarketplace
npx hardhat run scripts/deploy.js --network localhost
```

🎉 **You'll see**: `✅ NFTMarketplace deployed to: 0x...`

**Copy that address!** It will look like: `0x5FbDB2315678afecb367f032d93F642f64180aa3`

---

## 📝 Update the Frontend

Open `app.js` and find line 14:

```javascript
const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000";
```

Replace with your deployed address:

```javascript
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // YOUR ADDRESS HERE
```

Save the file.

---

## 🦊 Configure MetaMask

### Add Localhost Network

1. Open MetaMask
2. Click network dropdown (top)
3. Click "Add network" → "Add network manually"
4. Enter:
   - **Network name**: Hardhat Local
   - **RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `31337`
   - **Currency symbol**: ETH
5. Click "Save"

### Import a Test Account

1. From the hardhat node output, copy ANY private key (starts with `0x...`)
2. In MetaMask: Click account icon → "Import Account"
3. Paste the private key
4. Click "Import"

✅ You now have 10,000 test ETH!

---

## 🎨 Run the dApp

```bash
npm start
```

Then open: **http://localhost:8000**

---

## 🎯 Use Your NFT Marketplace

1. Click **"Connect Wallet"** → Approve in MetaMask
2. Go to **"Mint NFT"** tab:
   - Enter name: "My First NFT"
   - Enter description: "This is amazing!"  
   - Upload an image
   - Click **"Mint NFT"** → Confirm in MetaMask
3. Wait ~2 seconds
4. Go to **"My NFTs"** tab → See your NFT!
5. Click **"List for Sale"** → Enter price (e.g., 0.1) → Confirm
6. Go to **"Marketplace"** → See it listed!

To test buying:
- Import another test account in MetaMask
- Switch to that account
- Go to Marketplace
- Click "Buy Now" on your NFT!

---

## 📁 Project Summary

Everything is set up and working:

✅ **Smart Contract**: `contracts/NFTMarketplace.sol` - OpenZeppelin v5 compatible  
✅ **Frontend**: `index.html` - Beautiful UI with TailwindCSS  
✅ **Logic**: `app.js` - Full blockchain integration  
✅ **Deployment**: `scripts/deploy.js` - Ready to deploy  
✅ **Config**: `hardhat.config.js` - Hardhat 2.x configured  

---

## 🔧 Troubleshooting

**"Transaction failed"**
- Make sure MetaMask is on "Hardhat Local" network
- Make sure hardhat node is running

**"Contract not found"**
- Check you updated `app.js` with correct contract address
- Make sure you deployed to localhost network

**"Can't connect wallet"**
- Refresh the browser page
- Check MetaMask is unlocked

---

## 🎉 You're Done!

Your complete NFT marketplace is ready to use. Happy minting! 🚀

---

## Alternative: Deploy to Sepolia Testnet

Want to deploy to a real testnet instead of localhost?

1. Get Sepolia ETH from: https://sepoliafaucet.com
2. Create `.env` file:
   ```
   SEPOLIA_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com
   PRIVATE_KEY=your_metamask_private_key_here
   ```
3. Deploy:
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```
4. Update `app.js` with the Sepolia contract address
5. Switch MetaMask to Sepolia network
6. Use the dApp!
