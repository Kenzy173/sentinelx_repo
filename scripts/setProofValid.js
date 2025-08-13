// Usage: node scripts/setProofValid.js <proofHex>
const { ethers } = require("hardhat");

async function main() {
  const proofHex = process.argv[2];
  if(!proofHex) {
    console.error("Usage: node scripts/setProofValid.js <proofHex>");
    process.exit(1);
  }
  const [signer] = await ethers.getSigners();
  // change this address after deploy output
  const verifierAddress = process.env.MOCK_VERIFIER || "";
  if(!verifierAddress) {
    console.error("Set MOCK_VERIFIER env var to MockVerifier address");
    process.exit(1);
  }
  const Verifier = await ethers.getContractAt("MockVerifier", verifierAddress);
  const hash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes(proofHex));
  const tx = await Verifier.connect(signer).setValid(hash, true);
  await tx.wait();
  console.log("Marked proof valid hash:", hash);
}

main().catch((err) => { console.error(err); process.exit(1); });
