// Minimal example: after deploying a new implementation contract, propose an upgrade via Governor
const { ethers } = require("hardhat");

async function main() {
  const newImpl = process.argv[2];
  if(!newImpl) {
    console.error("Usage: node scripts/proposePatch.js <newImplAddress>");
    process.exit(1);
  }
  const governorAddress = process.env.GOVERNOR || "";
  const proxyAddress = process.env.PROXY_ADMIN || "";
  if(!governorAddress || !proxyAddress) {
    console.error("Set GOVERNOR and PROXY_ADMIN env vars");
    process.exit(1);
  }
  const governor = await ethers.getContractAt("SimpleGovernor", governorAddress);
  // encode upgradeTo on proxy (assuming proxy is UUPS with upgradeTo)
  const iface = new ethers.utils.Interface(["function upgradeTo(address)"]);
  const calldata = iface.encodeFunctionData("upgradeTo", [newImpl]);
  const tx = await governor.propose([proxyAddress], [0], [calldata], "Auto-patch proposal");
  await tx.wait();
  console.log("Proposal submitted");
}

main().catch((err) => { console.error(err); process.exit(1); });
