# NFT Marketplace dApp

A simple NFT marketplace decentralized application (dApp) built with plain HTML, CSS, JavaScript, TailwindCSS, and Solidity smart contracts.

## 📁 Project Structure

```
nftmarketplace/
├── NFTMarketplace.sol   # Solidity smart contract
├── index.html           # Main HTML page
├── app.js              # JavaScript for blockchain interactions
└── README.md           # This file
```

## 🔧 Components

### 1. Smart Contract (`NFTMarketplace.sol`)

An ERC721-based NFT contract with marketplace functionality:

- **Minting**: Users can mint new NFTs with custom metadata URIs
- **Listing**: NFT owners can list their tokens for sale at a specified price
- **Buying**: Anyone can purchase listed NFTs by paying the asking price
- **Cancel Listing**: Sellers can remove their NFTs from the marketplace

**Key Functions**:
- `mintNFT(string tokenURI)`: Mint a new NFT with metadata
- `listNFT(uint256 tokenId, uint256 price)`: List an NFT for sale
- `buyNFT(uint256 tokenId)`: Purchase a listed NFT
- `cancelListing(uint256 tokenId)`: Remove listing
- `getTotalSupply()`: Get total number of minted NFTs
- `getListing(uint256 tokenId)`: Get listing details

**Dependencies**: 
- OpenZeppelin Contracts v5.0+
  - `@openzeppelin/contracts/token/ERC721/ERC721.sol`
  - `@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol`
  - `@openzeppelin/contracts/access/Ownable.sol`
  - `@openzeppelin/contracts/utils/Counters.sol`

### 2. Frontend (`index.html`)

A responsive single-page application with three main sections:

- **Mint NFT**: Create new NFTs by uploading an image and adding metadata
- **My NFTs**: View all NFTs owned by the connected wallet
- **Marketplace**: Browse and purchase NFTs listed by other users

**Features**:
- Beautiful gradient background with glassmorphism effects
- Responsive grid layout for NFT cards
- Image preview when minting
- Modal dialog for listing NFTs
- Status notifications for transactions

**External Libraries**:
- TailwindCSS (via CDN) for styling
- ethers.js v5.7.2 (via CDN) for blockchain interactions

### 3. Application Logic (`app.js`)

Handles all blockchain interactions and UI updates:

**Core Functions**:

- **Wallet Connection**:
  - `connectWallet()`: Connect to MetaMask and initialize contract
  - `handleAccountsChanged()`: Handle account switching

- **NFT Creation**:
  - `handleImageUpload()`: Preview uploaded images
  - `createNFTMetadata()`: Convert image to base64 and create JSON metadata
  - `mintNFT()`: Mint NFT with base64 metadata URI

- **NFT Management**:
  - `loadMyNFTs()`: Fetch all NFTs owned by user
  - `displayMyNFTs()`: Render user's NFT collection
  - `openListModal()`: Open modal to list NFT
  - `confirmListNFT()`: Execute listing transaction
  - `cancelListing()`: Cancel an existing listing

- **Marketplace**:
  - `loadMarketplace()`: Fetch all listed NFTs
  - `displayMarketplace()`: Render marketplace NFTs
  - `buyNFT()`: Purchase a listed NFT

- **UI Helpers**:
  - `switchTab()`: Navigate between sections
  - `showStatus()`: Display transaction status messages

## 🚀 Setup Instructions

### 1. Deploy the Smart Contract

1. Install dependencies:
   ```bash
   npm install --save-dev hardhat @openzeppelin/contracts
   ```

2. Set up Hardhat project (if not already done):
   ```bash
   npx hardhat init
   ```

3. Copy `NFTMarketplace.sol` to your Hardhat `contracts/` directory

4. Create a deployment script (`scripts/deploy.js`):
   ```javascript
   async function main() {
     const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");
     const marketplace = await NFTMarketplace.deploy();
     await marketplace.deployed();
     console.log("NFTMarketplace deployed to:", marketplace.address);
   }

   main()
     .then(() => process.exit(0))
     .catch((error) => {
       console.error(error);
       process.exit(1);
     });
   ```

5. Deploy to a testnet (e.g., Sepolia, Goerli):
   ```bash
   npx hardhat run scripts/deploy.js --network sepolia
   ```

6. Copy the deployed contract address

### 2. Configure the Frontend

1. Open `app.js`

2. Update the `CONTRACT_ADDRESS` constant (line 14):
   ```javascript
   const CONTRACT_ADDRESS = "0xYourDeployedContractAddress";
   ```

### 3. Run the dApp

1. Simply open `index.html` in a web browser

   OR

2. Use a local web server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (install http-server globally)
   npx http-server -p 8000
   ```

3. Navigate to `http://localhost:8000` in your browser

### 4. Connect MetaMask

1. Ensure MetaMask is installed in your browser
2. Switch to the same network where you deployed the contract
3. Click "Connect Wallet" button
4. Approve the connection in MetaMask

## 💡 How It Works

### NFT Metadata Storage

This implementation uses **base64-encoded data URIs** for NFT metadata:

1. User uploads an image → converted to base64
2. Metadata JSON created with name, description, and base64 image
3. Entire JSON is base64-encoded and stored as `data:application/json;base64,...`
4. This URI is stored on-chain in the smart contract

**Example metadata structure**:
```json
{
  "name": "My Awesome NFT",
  "description": "This is a description",
  "image": "data:image/png;base64,iVBORw0KG..."
}
```

**Note**: This approach stores all data on-chain, which is expensive for real use. In production, you would use IPFS or another decentralized storage solution.

### Transaction Flow

**Minting**:
1. User fills form and uploads image
2. Image converted to base64
3. Metadata JSON created and encoded
4. `mintNFT()` called with base64 URI
5. Smart contract mints NFT and assigns to user

**Listing**:
1. User clicks "List for Sale" on their NFT
2. Enters price in ETH
3. `listNFT()` called with token ID and price in wei
4. Smart contract records listing

**Buying**:
1. User clicks "Buy Now" on marketplace NFT
2. `buyNFT()` called with token ID and payment
3. Smart contract transfers ETH to seller
4. Smart contract transfers NFT to buyer
5. Listing is removed

## 🎨 Features

✅ MetaMask wallet integration  
✅ Mint NFTs with custom images and metadata  
✅ Base64 encoding for demo purposes (no external storage needed)  
✅ List NFTs for sale with custom pricing  
✅ Browse marketplace and purchase NFTs  
✅ Cancel listings  
✅ View owned NFT collection  
✅ Responsive UI with modern design  
✅ Real-time transaction status updates  
✅ Event listening for blockchain events  

## ⚠️ Important Notes

1. **Contract Address**: You MUST update the `CONTRACT_ADDRESS` in `app.js` after deploying

2. **Network**: Ensure MetaMask is connected to the same network as your deployed contract

3. **Gas Fees**: All transactions require gas fees paid in the native currency (ETH for Ethereum)

4. **Base64 Storage**: Storing images as base64 on-chain is very expensive. This is for demo purposes only.

5. **Security**: This is a simple demo without advanced security features. For production:
   - Add access controls
   - Implement royalties
   - Add emergency pause functionality
   - Use IPFS for metadata storage
   - Add comprehensive testing

## 🔍 Testing

To test the dApp:

1. **Mint NFT**:
   - Navigate to "Mint NFT" tab
   - Fill in name and description
   - Upload an image
   - Click "Mint NFT"
   - Confirm transaction in MetaMask

2. **List NFT**:
   - Go to "My NFTs" tab
   - Click "List for Sale" on any NFT
   - Enter price in ETH
   - Confirm transaction

3. **Buy NFT**:
   - Go to "Marketplace" tab
   - Click "Buy Now" on any listed NFT
   - Confirm transaction with payment

## 📝 License

MIT

## 🤝 Contributing

This is a simple demo project. Feel free to fork and enhance it!

## 📚 Resources

- [Solidity Documentation](https://docs.soliditylang.org/)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
- [ethers.js Documentation](https://docs.ethers.org/v5/)
- [MetaMask Documentation](https://docs.metamask.io/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
