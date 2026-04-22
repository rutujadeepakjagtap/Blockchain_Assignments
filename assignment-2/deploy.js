const hre = require("hardhat");

async function main() {
  console.log("Deploying SimpleStorage contract...");

  // Get the contract factory
  const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");

  // Deploy the contract
  const storage = await SimpleStorage.deploy();

  await storage.waitForDeployment();

  const address = await storage.getAddress();
  console.log(`SimpleStorage deployed to: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
