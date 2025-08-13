# SentinelX - Hackathon Scaffold

SentinelX is a hackathon-ready scaffold combining:
- Self-Healing Smart Contracts (upgradeable proxy pattern + DAO governance)
- Cross-Reality Proof Layer (simulated IoT + mock verifier)

This repo is scaffolded to run locally using Hardhat. It includes example contracts, scripts, bot stubs, and IoT simulation scripts.
See the Intermediate DOCX for a detailed step-by-step guide.

## Quick start (local)
1. Install dependencies:
   ```bash
   npm install
   pip3 install slither-analyzer eth-account
   ```
2. Start Hardhat node in a terminal:
   ```bash
   npx hardhat node
   ```
3. Deploy contracts:
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```
4. Use scripts in `iot/` and `bot/` to simulate flows.

## Structure
See `/contracts`, `/scripts`, `/bot`, `/iot`, `/frontend` for components.
