const hre = require("hardhat");

async function main() {
    const NFTMarketplace = await hre.ethers.getContractFactory("NFTMarketplace");

    console.log("Deploying NFTMarketplace contract...");

    const marketplace = await NFTMarketplace.deploy();

    console.log("Waiting for deployment...");
    await marketplace.waitForDeployment();

    const address = await marketplace.getAddress();

    console.log("✅ NFTMarketplace deployed to:", address);
    console.log("\n📝 Next steps:");
    console.log("1. Copy the contract address above");
    console.log("2. Open app.js and update CONTRACT_ADDRESS (line 14) with this address");
    console.log("3. Configure MetaMask for localhost:8545 (Chain ID: 31337)");
    console.log("4. Import test account from hardhat node output");
    console.log("5. Run 'npm start' and open http://localhost:8000");
}

main()
    .then(function () {
        process.exit(0);
    })
    .catch(function (error) {
        console.error(error);
        process.exit(1);
    });
