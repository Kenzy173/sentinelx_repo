// Simple deploy script for local dev
const { ethers, upgrades } = require("hardhat");

async function main() {
  const Verifier = await ethers.getContractFactory("MockVerifier");
  const verifier = await Verifier.deploy();
  await verifier.deployed();
  console.log("MockVerifier deployed to:", verifier.address);

  const Sentinel = await ethers.getContractFactory("SentinelLogic");
  const sentinel = await upgrades.deployProxy(Sentinel, [verifier.address, ethers.utils.parseEther("0.001")], { initializer: "initialize" });
  await sentinel.deployed();
  console.log("Sentinel deployed to:", sentinel.address);

  // Deploy governance token and mint to deployer
  const Token = await ethers.getContractFactory("GovernanceToken");
  const token = await Token.deploy();
  await token.deployed();
  console.log("GovernanceToken deployed to:", token.address);

  // Fund sentinel with small ETH for payouts
  const [deployer] = await ethers.getSigners();
  await deployer.sendTransaction({ to: sentinel.address, value: ethers.utils.parseEther("0.05") });
  console.log("Funded sentinel with 0.05 ETH");

  console.log("\nDeployment complete. Update scripts with addresses as needed.");
}

main().catch((err) => { console.error(err); process.exit(1); });
