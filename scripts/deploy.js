const hre = require("hardhat");

async function main() {
  const initialSupply = 1000000;
  console.log("Deploying GreenCoin with initial supply:", initialSupply);

  const GreenCoin = await hre.ethers.deployContract("GreenCoin", [initialSupply], {
    gasLimit: 3000000,
  });

  await GreenCoin.waitForDeployment();

  console.log(
    `GreenCoin deployed to: ${GreenCoin.target}`
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
