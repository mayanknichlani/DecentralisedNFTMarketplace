// Contract ABI - Replace this with your deployed contract ABI
const CONTRACT_ABI = [
    "function mintNFT(string memory tokenURI) public returns (uint256)",
    "function listNFT(uint256 tokenId, uint256 price) public",
    "function buyNFT(uint256 tokenId) public payable",
    "function cancelListing(uint256 tokenId) public",
    "function getTotalSupply() public view returns (uint256)",
    "function ownerOf(uint256 tokenId) public view returns (address)",
    "function tokenURI(uint256 tokenId) public view returns (string memory)",
    "function getListing(uint256 tokenId) public view returns (uint256 price, address seller, bool isListed)",
    "event NFTMinted(uint256 indexed tokenId, address indexed minter, string tokenURI)",
    "event NFTListed(uint256 indexed tokenId, uint256 price, address indexed seller)",
    "event NFTSold(uint256 indexed tokenId, uint256 price, address indexed seller, address indexed buyer)"
];

// Replace this with your deployed contract address
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

let provider;
let signer;
let contract;
let userAddress;
let currentTokenIdForListing;

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    showSection('mintSection');
    document.getElementById('tabMint').classList.add('border-purple-400', 'bg-opacity-30');
});

// Setup event listeners
function setupEventListeners() {
    document.getElementById('connectWallet').addEventListener('click', connectWallet);
    document.getElementById('tabMint').addEventListener('click', () => switchTab('mintSection'));
    document.getElementById('tabMyNFTs').addEventListener('click', () => switchTab('myNFTsSection'));
    document.getElementById('tabMarketplace').addEventListener('click', () => switchTab('marketplaceSection'));
    document.getElementById('nftImage').addEventListener('change', handleImageUpload);
    document.getElementById('mintButton').addEventListener('click', mintNFT);
    document.getElementById('confirmList').addEventListener('click', confirmListNFT);
    document.getElementById('cancelList').addEventListener('click', closeListModal);
}

// Connect to MetaMask wallet
async function connectWallet() {
    try {
        if (typeof window.ethereum === 'undefined') {
            showStatus('Please install MetaMask to use this dApp!', 'error');
            return;
        }

        // Request account access
        await window.ethereum.request({ method: 'eth_requestAccounts' });

        provider = new ethers.providers.Web3Provider(window.ethereum);
        signer = provider.getSigner();
        userAddress = await signer.getAddress();

        // Initialize contract
        contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

        // Update UI
        document.getElementById('walletAddress').textContent = `${userAddress.substring(0, 6)}...${userAddress.substring(38)}`;
        document.getElementById('contractAddress').textContent = CONTRACT_ADDRESS;
        document.getElementById('walletInfo').classList.remove('hidden');
        document.getElementById('connectWallet').textContent = 'Connected';
        document.getElementById('connectWallet').disabled = true;
        document.getElementById('connectWallet').classList.add('opacity-75', 'cursor-not-allowed');

        showStatus('Wallet connected successfully!', 'success');

        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);

    } catch (error) {
        console.error('Error connecting wallet:', error);
        showStatus('Failed to connect wallet: ' + error.message, 'error');
    }
}

// Handle account changes
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        showStatus('Please connect to MetaMask', 'error');
        location.reload();
    } else {
        location.reload();
    }
}

// Handle image upload and create preview
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById('previewImg').src = e.target.result;
        document.getElementById('imagePreview').classList.remove('hidden');
    };
    reader.readAsDataURL(file);
}

// Convert image to base64 and create metadata JSON
async function createNFTMetadata() {
    const name = document.getElementById('nftName').value;
    const description = document.getElementById('nftDescription').value;
    const imageFile = document.getElementById('nftImage').files[0];

    if (!name || !description || !imageFile) {
        showStatus('Please fill all fields and upload an image', 'error');
        return null;
    }

    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const metadata = {
                name: name,
                description: description,
                image: e.target.result // base64 encoded image
            };

            // Convert metadata to base64 URI
            const metadataJSON = JSON.stringify(metadata);
            const base64Metadata = btoa(metadataJSON);
            const tokenURI = `data:application/json;base64,${base64Metadata}`;

            resolve(tokenURI);
        };
        reader.readAsDataURL(imageFile);
    });
}

// Mint NFT
async function mintNFT() {
    if (!contract) {
        showStatus('Please connect your wallet first', 'error');
        return;
    }

    try {
        showStatus('Creating NFT metadata...', 'info');
        const tokenURI = await createNFTMetadata();

        if (!tokenURI) return;

        showStatus('Minting NFT... Please confirm the transaction', 'info');
        const tx = await contract.mintNFT(tokenURI, {
            gasLimit: 10000000 // 10 million gas to handle large base64 images
        });

        showStatus('Transaction submitted. Waiting for confirmation...', 'info');
        const receipt = await tx.wait();

        // Extract token ID from event - with safer parsing
        let tokenId = 'Unknown';
        try {
            const event = receipt.events?.find(e => e.event === 'NFTMinted');
            if (event && event.args && event.args.tokenId) {
                tokenId = event.args.tokenId.toString();
            } else {
                // Fallback: get total supply from contract
                const totalSupply = await contract.getTotalSupply();
                tokenId = totalSupply.toString();
            }
        } catch (e) {
            console.log('Could not extract token ID from event:', e);
        }

        showStatus(`NFT minted successfully!${tokenId !== 'Unknown' ? ' Token ID: ' + tokenId : ''}`, 'success');

        // Clear form
        document.getElementById('nftName').value = '';
        document.getElementById('nftDescription').value = '';
        document.getElementById('nftImage').value = '';
        document.getElementById('imagePreview').classList.add('hidden');

        // Switch to My NFTs tab
        setTimeout(() => {
            switchTab('myNFTsSection');
        }, 2000);

    } catch (error) {
        console.error('Error minting NFT:', error);
        showStatus('Failed to mint NFT: ' + (error.message || error), 'error');
    }
}

// Load user's NFTs
async function loadMyNFTs() {
    if (!contract || !userAddress) {
        document.getElementById('noMyNFTs').classList.remove('hidden');
        return;
    }

    try {
        const totalSupply = await contract.getTotalSupply();
        const myNFTs = [];

        // Check each token to see if user owns it
        for (let i = 1; i <= totalSupply.toNumber(); i++) {
            try {
                const owner = await contract.ownerOf(i);
                if (owner.toLowerCase() === userAddress.toLowerCase()) {
                    const tokenURI = await contract.tokenURI(i);
                    const listing = await contract.getListing(i);
                    myNFTs.push({
                        tokenId: i,
                        tokenURI: tokenURI,
                        isListed: listing.isListed,
                        price: listing.price
                    });
                }
            } catch (error) {
                // Token doesn't exist or other error, skip
                continue;
            }
        }

        displayMyNFTs(myNFTs);

    } catch (error) {
        console.error('Error loading NFTs:', error);
        showStatus('Failed to load NFTs', 'error');
    }
}

// Display user's NFTs
function displayMyNFTs(nfts) {
    const grid = document.getElementById('myNFTsGrid');
    const noNFTs = document.getElementById('noMyNFTs');

    if (nfts.length === 0) {
        grid.innerHTML = '';
        noNFTs.classList.remove('hidden');
        return;
    }

    noNFTs.classList.add('hidden');
    grid.innerHTML = '';

    nfts.forEach(nft => {
        const metadata = JSON.parse(atob(nft.tokenURI.split(',')[1]));

        const card = document.createElement('div');
        card.className = 'bg-white bg-opacity-10 backdrop-blur-md rounded-xl overflow-hidden border border-white border-opacity-20 shadow-xl transition-transform hover:scale-105';
        card.innerHTML = `
            <img src="${metadata.image}" alt="${metadata.name}" class="w-full h-64 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-bold mb-2">${metadata.name}</h3>
                <p class="text-sm text-gray-300 mb-4">${metadata.description}</p>
                <p class="text-xs text-gray-400 mb-4">Token ID: #${nft.tokenId}</p>
                ${nft.isListed
                ? `<div class="bg-green-500 bg-opacity-20 border border-green-500 rounded-lg px-4 py-2 text-center">
                        <p class="text-sm font-semibold text-green-400">Listed for ${ethers.utils.formatEther(nft.price)} ETH</p>
                       </div>
                       <button onclick="cancelListing(${nft.tokenId})" class="w-full mt-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition-all">
                        Cancel Listing
                       </button>`
                : `<button onclick="openListModal(${nft.tokenId})" class="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 px-4 py-2 rounded-lg font-semibold transition-all">
                        List for Sale
                       </button>`
            }
            </div>
        `;
        grid.appendChild(card);
    });
}

// Load marketplace listings
async function loadMarketplace() {
    if (!contract) {
        document.getElementById('noListings').classList.remove('hidden');
        return;
    }

    try {
        const totalSupply = await contract.getTotalSupply();
        const listings = [];

        // Check each token for listings
        for (let i = 1; i <= totalSupply.toNumber(); i++) {
            try {
                const listing = await contract.getListing(i);
                if (listing.isListed && listing.seller.toLowerCase() !== userAddress.toLowerCase()) {
                    const tokenURI = await contract.tokenURI(i);
                    const owner = await contract.ownerOf(i);
                    listings.push({
                        tokenId: i,
                        tokenURI: tokenURI,
                        price: listing.price,
                        seller: listing.seller
                    });
                }
            } catch (error) {
                continue;
            }
        }

        displayMarketplace(listings);

    } catch (error) {
        console.error('Error loading marketplace:', error);
        showStatus('Failed to load marketplace', 'error');
    }
}

// Display marketplace listings
function displayMarketplace(listings) {
    const grid = document.getElementById('marketplaceGrid');
    const noListings = document.getElementById('noListings');

    if (listings.length === 0) {
        grid.innerHTML = '';
        noListings.classList.remove('hidden');
        return;
    }

    noListings.classList.add('hidden');
    grid.innerHTML = '';

    listings.forEach(listing => {
        const metadata = JSON.parse(atob(listing.tokenURI.split(',')[1]));

        const card = document.createElement('div');
        card.className = 'bg-white bg-opacity-10 backdrop-blur-md rounded-xl overflow-hidden border border-white border-opacity-20 shadow-xl transition-transform hover:scale-105';
        card.innerHTML = `
            <img src="${metadata.image}" alt="${metadata.name}" class="w-full h-64 object-cover">
            <div class="p-6">
                <h3 class="text-xl font-bold mb-2">${metadata.name}</h3>
                <p class="text-sm text-gray-300 mb-4">${metadata.description}</p>
                <p class="text-xs text-gray-400 mb-2">Token ID: #${listing.tokenId}</p>
                <p class="text-xs text-gray-400 mb-4">Seller: ${listing.seller.substring(0, 6)}...${listing.seller.substring(38)}</p>
                <div class="bg-purple-500 bg-opacity-20 border border-purple-500 rounded-lg px-4 py-3 mb-4">
                    <p class="text-lg font-bold text-center">${ethers.utils.formatEther(listing.price)} ETH</p>
                </div>
                <button onclick="buyNFT(${listing.tokenId}, '${listing.price}')" class="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-4 py-3 rounded-lg font-semibold transition-all">
                    Buy Now
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Open list modal
function openListModal(tokenId) {
    currentTokenIdForListing = tokenId;
    document.getElementById('listModal').classList.remove('hidden');
    document.getElementById('listModal').classList.add('flex');
}

// Close list modal
function closeListModal() {
    document.getElementById('listModal').classList.add('hidden');
    document.getElementById('listModal').classList.remove('flex');
    document.getElementById('listPrice').value = '';
}

// Confirm listing NFT
async function confirmListNFT() {
    const price = document.getElementById('listPrice').value;

    if (!price || parseFloat(price) <= 0) {
        showStatus('Please enter a valid price', 'error');
        return;
    }

    try {
        showStatus('Listing NFT... Please confirm the transaction', 'info');
        const priceInWei = ethers.utils.parseEther(price);
        const tx = await contract.listNFT(currentTokenIdForListing, priceInWei);

        showStatus('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        showStatus('NFT listed successfully!', 'success');
        closeListModal();

        // Reload My NFTs
        setTimeout(() => {
            loadMyNFTs();
        }, 1000);

    } catch (error) {
        console.error('Error listing NFT:', error);
        showStatus('Failed to list NFT: ' + (error.message || error), 'error');
    }
}

// Cancel listing
async function cancelListing(tokenId) {
    try {
        showStatus('Canceling listing... Please confirm the transaction', 'info');
        const tx = await contract.cancelListing(tokenId);

        showStatus('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        showStatus('Listing canceled successfully!', 'success');

        // Reload My NFTs
        setTimeout(() => {
            loadMyNFTs();
        }, 1000);

    } catch (error) {
        console.error('Error canceling listing:', error);
        showStatus('Failed to cancel listing: ' + (error.message || error), 'error');
    }
}

// Buy NFT
async function buyNFT(tokenId, price) {
    try {
        showStatus('Buying NFT... Please confirm the transaction', 'info');
        const tx = await contract.buyNFT(tokenId, { value: price });

        showStatus('Transaction submitted. Waiting for confirmation...', 'info');
        await tx.wait();

        showStatus('NFT purchased successfully!', 'success');

        // Reload marketplace
        setTimeout(() => {
            loadMarketplace();
            switchTab('myNFTsSection');
        }, 2000);

    } catch (error) {
        console.error('Error buying NFT:', error);
        showStatus('Failed to buy NFT: ' + (error.message || error), 'error');
    }
}

// Switch tabs
function switchTab(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });

    // Remove active state from all tabs
    document.querySelectorAll('.tab-button').forEach(tab => {
        tab.classList.remove('border-purple-400', 'bg-opacity-30');
    });

    // Show selected section
    document.getElementById(sectionId).classList.remove('hidden');

    // Add active state to clicked tab
    const tabMap = {
        'mintSection': 'tabMint',
        'myNFTsSection': 'tabMyNFTs',
        'marketplaceSection': 'tabMarketplace'
    };
    document.getElementById(tabMap[sectionId]).classList.add('border-purple-400', 'bg-opacity-30');

    // Load data for the section
    if (sectionId === 'myNFTsSection') {
        loadMyNFTs();
    } else if (sectionId === 'marketplaceSection') {
        loadMarketplace();
    }
}

// Show section (helper for initial load)
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
}

// Show status message
function showStatus(message, type) {
    const statusDiv = document.getElementById('statusMessage');
    const statusText = document.getElementById('statusText');

    statusText.textContent = message;

    // Remove previous color classes
    statusDiv.classList.remove('border-green-500', 'border-red-500', 'border-blue-500');

    // Add appropriate color
    if (type === 'success') {
        statusDiv.classList.add('border-green-500');
    } else if (type === 'error') {
        statusDiv.classList.add('border-red-500');
    } else {
        statusDiv.classList.add('border-blue-500');
    }

    statusDiv.classList.remove('hidden');

    // Auto-hide after 5 seconds
    setTimeout(() => {
        statusDiv.classList.add('hidden');
    }, 5000);
}
