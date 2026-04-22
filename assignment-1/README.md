# Assignment 1: Smart Contract Basics

## Objective
To create, compile, and deploy a basic smart contract using the Hardhat environment.

## Contract: SimpleStorage.sol
The contract `SimpleStorage` allows users to:
1. Store a non-negative integer (`value`).
2. Store a text message (`message`).
3. Emit events whenever these values are updated.

### Key Functions
- `setValue(uint256 _value)`: Updates the `value` variable.
- `setMessage(string memory _msg)`: Updates the `message` variable.

## Steps to Run

### 1. Compilation
Run the following command to compile the contract:
```bash
npx hardhat compile
```

### 2. Local Deployment
Start a local Hardhat node in a separate terminal:
```bash
npx hardhat node
```

Then, deploy the contract to the local network (see Assignment 2 for scripts):
```bash
npx hardhat run [path-to-deploy-script] --network localhost
```

## Screenshots Required
- [ ] Compilation success in terminal.
- [ ] Local node logs showing account addresses.

---
*Developed for Blockchain Lab.*
