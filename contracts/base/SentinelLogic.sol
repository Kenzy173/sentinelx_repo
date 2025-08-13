// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts-upgradeable/proxy/utils/Initializable.sol";
import "@openzeppelin/contracts-upgradeable/access/OwnableUpgradeable.sol";
import "@openzeppelin/contracts-upgradeable/proxy/utils/UUPSUpgradeable.sol";

interface IVerifier {
    function verify(bytes calldata proof) external view returns (bool);
}

contract SentinelLogic is Initializable, OwnableUpgradeable, UUPSUpgradeable {
    address public verifier;
    uint256 public payoutAmount;

    event ProofClaimed(address indexed claimer, uint256 amount);

    function initialize(address _verifier, uint256 _payout) public initializer {
        __Ownable_init();
        __UUPSUpgradeable_init();
        verifier = _verifier;
        payoutAmount = _payout;
    }

    function _authorizeUpgrade(address) internal override onlyOwner {}

    function setVerifier(address _verifier) external onlyOwner {
        verifier = _verifier;
    }

    function setPayout(uint256 p) external onlyOwner {
        payoutAmount = p;
    }

    function claim(bytes calldata proof) external {
        require(IVerifier(verifier).verify(proof), "invalid proof");
        // payout in ETH
        (bool ok, ) = payable(msg.sender).call{value: payoutAmount}("");
        require(ok, "transfer failed");
        emit ProofClaimed(msg.sender, payoutAmount);
    }

    receive() external payable {}
    fallback() external payable {}
}
