async function main() {
    // Get the contract factory
    const NFTMarketplace = await ethers.getContractFactory("NFTMarketplace");

    console.log("Deploying NFTMarketplace contract...");

    // Deploy the contract
    const marketplace = await NFTMarketplace.deploy();

    console.log("Waiting for deployment...");
    await marketplace.deployed();

    console.log("✅ NFTMarketplace deployed to:", marketplace.address);
    console.log("\n📝 Next steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Open app.js and update CONTRACT_ADDRESS with this address");
    console.log("3. Open index.html in your browser to use the dApp");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
