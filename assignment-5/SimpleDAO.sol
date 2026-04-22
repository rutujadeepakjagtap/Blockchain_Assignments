// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleDAO
 * @dev A minimalist Decentralized Autonomous Organization for basic voting.
 */
contract SimpleDAO {
    struct Proposal {
        string description;
        uint256 voteCount;
        bool executed;
        mapping(address => bool) hasVoted;
    }

    Proposal[] public proposals;
    address public owner;

    event ProposalCreated(uint256 proposalId, string description);
    event Voted(uint256 proposalId, address voter);
    event ProposalExecuted(uint256 proposalId);

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Create a new proposal for members to vote on.
     */
    function createProposal(string memory _description) public {
        Proposal storage newProposal = proposals.push();
        newProposal.description = _description;
        newProposal.voteCount = 0;
        newProposal.executed = false;

        emit ProposalCreated(proposals.length - 1, _description);
    }

    /**
     * @dev Vote for a proposal. Simple 'each address gets one vote' logic.
     */
    function vote(uint256 _proposalId) public {
        require(_proposalId < proposals.length, "Invalid proposal ID");
        Proposal storage proposal = proposals[_proposalId];
        require(!proposal.hasVoted[msg.sender], "Already voted");
        require(!proposal.executed, "Proposal already executed");

        proposal.hasVoted[msg.sender] = true;
        proposal.voteCount += 1;

        emit Voted(_proposalId, msg.sender);
    }

    /**
     * @dev Execute a proposal (dummy logic for simplicity in lab).
     */
    function executeProposal(uint256 _proposalId) public {
        require(_proposalId < proposals.length, "Invalid proposal ID");
        Proposal storage proposal = proposals[_proposalId];
        require(!proposal.executed, "Already executed");
        require(proposal.voteCount > 0, "No votes cast");

        proposal.executed = true;

        emit ProposalExecuted(_proposalId);
    }

    /**
     * @dev Get the total number of proposals.
     */
    function getProposalCount() public view returns (uint256) {
        return proposals.length;
    }
}
