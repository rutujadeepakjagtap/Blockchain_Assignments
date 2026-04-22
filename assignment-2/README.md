# Assignment 2: Polygon Deployment

## Objective
To deploy the smart contract to a live blockchain network (Polygon Amoy Testnet) using Hardhat.

## Prerequisites
1. A Wallet (e.g., MetaMask).
2. Polygon Amoy Testnet tokens (from a faucet).
3. Alchemy or Infura API key for Polygon Amoy.

## Deployment Script: `deploy.js`
The script uses `ethers.js` to:
1. Connect to the specified network.
2. Load the contract factory.
3. Deploy the contract and wait for confirmation.
4. Log the deployed contract address.

## Steps to Deploy

### 1. Environment Variables
Create a `.env` file in the root directory and add your credentials:
```env
AMOY_RPC_URL=https://polygon-amoy.g.alchemy.com/v2/YOUR_API_KEY
PRIVATE_KEY=your_wallet_private_key
```

### 2. Deployment Command
Run the following command to deploy to Polygon Amoy:
```bash
npx hardhat run assignment-2/deploy.js --network amoy
```

## Screenshots Required
- [ ] Terminal log showing "SimpleStorage deployed to: 0x..."
- [ ] Polygon Explorer (OKLink) link/screenshot of the transaction.

### Deployment Result
- **Contract Address**: `[Enter your address here after deployment]`

---
*Developed for Blockchain Lab.*
