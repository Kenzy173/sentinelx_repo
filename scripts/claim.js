// claim a proof: node scripts/claim.js <proofHex>
const { ethers } = require("hardhat");

async function main() {
  const proofHex = process.argv[2];
  if(!proofHex) {
    console.error("Usage: node scripts/claim.js <proofHex>");
    process.exit(1);
  }
  const [acct] = await ethers.getSigners();
  const sentinelAddress = process.env.SENTINEL_CONTRACT || "";
  if(!sentinelAddress) {
    console.error("Set SENTINEL_CONTRACT env var to sentinel address");
    process.exit(1);
  }
  const Sentinel = await ethers.getContractAt("SentinelLogic", sentinelAddress);
  const tx = await Sentinel.connect(acct).claim(ethers.utils.toUtf8Bytes(proofHex));
  await tx.wait();
  console.log("Claim tx mined");
}

main().catch((err) => { console.error(err); process.exit(1); });
