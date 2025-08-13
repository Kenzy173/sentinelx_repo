// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/governance/TimelockController.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorSettings.sol";
import "@openzeppelin/contracts/governance/Governor.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorVotes.sol";
import "@openzeppelin/contracts/governance/extensions/GovernorCountingSimple.sol";

contract SimpleGovernor is Governor, GovernorSettings, GovernorVotes, GovernorCountingSimple {
    constructor(IVotes _token, TimelockController _timelock)
        Governor("SimpleGovernor")
        GovernorSettings(1, 65_000, 0)
        GovernorVotes(_token)
    {
        // Timelock used for execution in more advanced setups
    }

    // The following functions are overrides required by Solidity.
    function votingDelay() public view override(GovernorSettings) returns (uint256) {
        return super.votingDelay();
    }

    function votingPeriod() public view override(GovernorSettings) returns (uint256) {
        return super.votingPeriod();
    }

    function quorum(uint256 blockNumber) public view override returns (uint256) {
        return 1; // minimal for hackathon
    }

    function getVotes(address account, uint256 blockNumber) public view override returns (uint256) {
        return super.getVotes(account, blockNumber);
    }

    function state(uint256 proposalId) public view override returns (ProposalState) {
        return super.state(proposalId);
    }

    function proposalThreshold() public view override(GovernorSettings, Governor) returns (uint256) {
        return super.proposalThreshold();
    }
}
