const hre = require("hardhat");

async function main() {
    console.log("Starting deployment to Monad Devnet...");

    const OzyBond = await hre.ethers.getContractFactory("OzyBond");
    const ozyBond = await OzyBond.deploy();

    await ozyBond.waitForDeployment();

    const address = await ozyBond.getAddress();

    console.log(`OzyBond deployed to: ${address}`);
    console.log("Verifying contract...");

    // Initialize some initial markets if needed
    // await ozyBond.initMarket(hre.ethers.formatBytes32String("TECHB"));
    // console.log("Market TECHB initialized.");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
