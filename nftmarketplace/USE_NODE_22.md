# 🚨 IMPORTANT: Use Node.js 22

## The Issue
Your terminal is still using **Node.js 20.15.1**, but you need **Node.js 22** for Hardhat 3.0.

## The Fix

### Option 1: Run this in your current terminal
```bash
nvm use 22
node --version  # Should show v22.21.1
```

### Option 2: Make Node 22 the default
```bash
nvm alias default 22
```

Then **close and reopen your terminal**, or run:
```bash
source ~/.nvm/nvm.sh
nvm use 22
```

### Option 3: Start a fresh terminal
1. Close your current terminal
2. Open a new terminal window
3. Run: `nvm use 22`
4. Navigate back to project: `cd /Users/eeshanonweb/nftmarketplace`

---

## Once Node 22 is Active

### Start Local Hardhat Network
```bash
npx hardhat node
```

This will:
- Start a local Ethereum blockchain
- Give you 20 test accounts with 10,000 ETH each
- Show account addresses and private keys
- Keep running (don't close this terminal)

### In a NEW Terminal, Deploy Contract
```bash
cd /Users/eeshanonweb/nftmarketplace
nvm use 22
npx hardhat run scripts/deploy.js --network localhost
```

This will deploy your contract and show you the contract address.

### Update app.js
Copy the deployed contract address and update line 14 in `app.js`:
```javascript
const CONTRACT_ADDRESS = "0xYourContractAddressHere";
```

### Configure MetaMask for Local Network
1. Open MetaMask
2. Click network dropdown → Add Network → Add Network Manually
3. Enter:
   - **Network Name**: Hardhat Local
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH
4. Import one of the test accounts from the hardhat node output

### Run the dApp
```bash
npm start
```

Open http://localhost:8000 in your browser!

---

## Still Having Issues?

### Just Use Remix! (Recommended)
Seriously, it's SO much easier:
1. Go to https://remix.ethereum.org
2. Upload `contracts/NFTMarketplace.sol`
3. Compile
4. Deploy with MetaMask to Sepolia testnet
5. Update `app.js` with contract address
6. Open `index.html` - done!

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed Remix instructions.
