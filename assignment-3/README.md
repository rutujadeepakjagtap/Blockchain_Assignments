# Assignment 3: Web + MetaMask Integration

## Objective
To build a frontend interface that allows users to interact with the deployed smart contract using their browser and the MetaMask wallet.

## Frontend Stack
- **HTML/CSS**: For structure and minimalist UI.
- **JavaScript**: Core logic.
- **Ethers.js**: To communicate with the Ethereum blockchain.

## Features
1. **Connect Wallet**: Requests account access from MetaMask.
2. **Read Contract**: Fetches and displays the current `value` and `message` from the blockchain.
3. **Write Contract**: Sends transactions to update the `value` and `message`.

## How to Run

### 1. Update Contract Address
Open `frontend/app.js` and replace `CONTRACT_ADDRESS` with your address from Assignment 2:
```javascript
const CONTRACT_ADDRESS = "0xYourAddress...";
```

### 2. Launch Interface
Open `frontend/index.html` directly in your browser or use a local server like "Live Server" in VS Code.

### 3. Interaction
- Click **Connect MetaMask** to start.
- Enter a number or text and click the respective **Update** button.
- Confirm the transaction in the MetaMask popup.
- Wait for the transaction to be mined and see the result!

## Screenshots Required
- [ ] MetaMask connection popup.
- [ ] DApp interface showing updated values from the chain.

---
*Developed for Blockchain Lab.*
