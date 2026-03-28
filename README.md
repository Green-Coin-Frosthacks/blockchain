# GreenCoin Blockchain Implementation

This folder contains the smart contracts, deployment scripts, and testing suites for the **GreenCoin (GC)** ERC-20 token.

## Tech Stack
- **Solidity**: ^0.8.0
- **Hardhat**: Development Environment
- **OpenZeppelin**: ERC-20 standard library

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Compile Contract
```bash
npx hardhat compile
```

### 3. Deploy Contract
```bash
npx hardhat run scripts/deploy.js --network localhost
```

## Contract Features
- **ERC-20 Standard**: Compliant with standard wallet integrations.
- **Initial Supply**: Minted to the deployer address at time of construction.
