# generate_patch.py - conservative patch generator (very basic)
# This script is a helper that creates a 'patched' copy of SentinelLogic.sol
# by adding ReentrancyGuard upgradeable and nonReentrant to claim function if missing.
import re, shutil, os
SRC = 'contracts/base/SentinelLogic.sol'
OUT = 'contracts/base/SentinelLogic_patched.sol'
with open(SRC) as f:
    src = f.read()
if 'nonReentrant' in src:
    print('Already patched or uses nonReentrant.')
else:
    src = src.replace('OwnableUpgradeable, UUPSUpgradeable {', 'OwnableUpgradeable, UUPSUpgradeable, ReentrancyGuardUpgradeable {')
    src = src.replace('function claim(bytes calldata proof) external {', 'function claim(bytes calldata proof) external nonReentrant {')
    # add import
    src = src.replace('UUPSUpgradeable.sol";', 'UUPSUpgradeable.sol";\nimport "@openzeppelin/contracts-upgradeable/security/ReentrancyGuardUpgradeable.sol";')
    with open(OUT, 'w') as f:
        f.write(src)
    print('Patched contract written to', OUT)
