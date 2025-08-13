// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MockVerifier {
    mapping(bytes32 => bool) public valid;

    event ProofSet(bytes32 indexed h, bool v);

    function setValid(bytes32 hash, bool v) external {
        valid[hash] = v;
        emit ProofSet(hash, v);
    }

    function verify(bytes calldata proof) external view returns (bool) {
        return valid[keccak256(proof)];
    }
}
