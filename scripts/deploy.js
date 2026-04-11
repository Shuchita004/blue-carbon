import hre from "hardhat";

async function main() {

  const Token = await hre.ethers.getContractFactory("BlueCarbonToken");
  const token = await Token.deploy();

  await token.waitForDeployment();

  console.log("Token deployed:", await token.getAddress());

  const Registry = await hre.ethers.getContractFactory("ProjectRegistry");
  const registry = await Registry.deploy();

  await registry.waitForDeployment();

  console.log("Registry deployed:", await registry.getAddress());

}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});