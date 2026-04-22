# Assignment 5: Decentralized Autonomous Organization (DAO)

## Objective
To understand the core concepts of decentralized governance by implementing a minimalist DAO contract.

## Contract: SimpleDAO.sol
The `SimpleDAO` contract implements a basic "One Person, One Vote" governance model. It does not require governance tokens, making it ideal for demonstrating the proposal/vote workflow.

### Features
1. **Proposals**: Any user can create a proposal with a description.
2. **Voting**: Users can vote for a proposal. The contract prevents multiple votes from the same address.
3. **Execution**: Once a proposal has votes, it can be marked as executed.

### Core Functions
- `createProposal(string memory _description)`: Starts a new governance item.
- `vote(uint256 _proposalId)`: Casts a vote for a specific ID.
- `executeProposal(uint256 _proposalId)`: Finalizes the proposal.

## Workflow (Step-by-Step)

### 1. Deployment
Deploy the `SimpleDAO.sol` contract using a script similar to Assignment 2:
```bash
npx hardhat run [path-to-deploy-script] --network localhost
```

### 2. Interaction
1. **Create Proposal**: Call `createProposal("Improve the lab manual")`.
2. **Vote**: Call `vote(0)` from multiple accounts to simulate a community.
3. **Check Status**: Query `proposals(0)` to see the vote count.
4. **Execute**: Call `executeProposal(0)` to finalize the governance action.

## Screenshots Required
- [ ] Successful proposal creation transaction.
- [ ] Voting transaction log.
- [ ] Contract state showing `executed: true` for a proposal.

---
*Developed for Blockchain Lab.*
