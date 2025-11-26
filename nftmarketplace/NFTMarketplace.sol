// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract NFTMarketplace is ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    struct NFTListing {
        uint256 price;
        address seller;
        bool isListed;
    }

    // Mapping from token ID to listing details
    mapping(uint256 => NFTListing) public listings;

    event NFTMinted(uint256 indexed tokenId, address indexed minter, string tokenURI);
    event NFTListed(uint256 indexed tokenId, uint256 price, address indexed seller);
    event NFTSold(uint256 indexed tokenId, uint256 price, address indexed seller, address indexed buyer);

    constructor() ERC721("NFTMarketplace", "NFTM") Ownable(msg.sender) {}

    /**
     * @dev Mint a new NFT with the given token URI
     * @param tokenURI The metadata URI for the NFT
     * @return The newly minted token ID
     */
    function mintNFT(string memory tokenURI) public returns (uint256) {
        _tokenIds.increment();
        uint256 newTokenId = _tokenIds.current();

        _mint(msg.sender, newTokenId);
        _setTokenURI(newTokenId, tokenURI);

        emit NFTMinted(newTokenId, msg.sender, tokenURI);
        return newTokenId;
    }

    /**
     * @dev List an NFT for sale
     * @param tokenId The ID of the token to list
     * @param price The price in wei
     */
    function listNFT(uint256 tokenId, uint256 price) public {
        require(ownerOf(tokenId) == msg.sender, "You don't own this NFT");
        require(price > 0, "Price must be greater than zero");
        require(!listings[tokenId].isListed, "NFT is already listed");

        listings[tokenId] = NFTListing({
            price: price,
            seller: msg.sender,
            isListed: true
        });

        emit NFTListed(tokenId, price, msg.sender);
    }

    /**
     * @dev Buy a listed NFT
     * @param tokenId The ID of the token to buy
     */
    function buyNFT(uint256 tokenId) public payable {
        NFTListing memory listing = listings[tokenId];
        
        require(listing.isListed, "NFT is not listed for sale");
        require(msg.value >= listing.price, "Insufficient payment");
        require(ownerOf(tokenId) == listing.seller, "Seller no longer owns this NFT");

        // Transfer payment to seller
        payable(listing.seller).transfer(listing.price);

        // Transfer NFT to buyer
        _transfer(listing.seller, msg.sender, tokenId);

        // Remove listing
        delete listings[tokenId];

        // Refund excess payment
        if (msg.value > listing.price) {
            payable(msg.sender).transfer(msg.value - listing.price);
        }

        emit NFTSold(tokenId, listing.price, listing.seller, msg.sender);
    }

    /**
     * @dev Cancel a listing
     * @param tokenId The ID of the token to unlist
     */
    function cancelListing(uint256 tokenId) public {
        require(listings[tokenId].seller == msg.sender, "You are not the seller");
        require(listings[tokenId].isListed, "NFT is not listed");

        delete listings[tokenId];
    }

    /**
     * @dev Get all token IDs (helper function for frontend)
     * @return Array of all minted token IDs
     */
    function getTotalSupply() public view returns (uint256) {
        return _tokenIds.current();
    }

    /**
     * @dev Check if a token is listed
     * @param tokenId The ID of the token to check
     * @return Whether the token is listed for sale
     */
    function isListed(uint256 tokenId) public view returns (bool) {
        return listings[tokenId].isListed;
    }

    /**
     * @dev Get listing details
     * @param tokenId The ID of the token
     * @return price The listing price
     * @return seller The seller address
     * @return isListed Whether the token is listed
     */
    function getListing(uint256 tokenId) public view returns (uint256 price, address seller, bool isListed) {
        NFTListing memory listing = listings[tokenId];
        return (listing.price, listing.seller, listing.isListed);
    }
}
