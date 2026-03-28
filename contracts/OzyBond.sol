// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract OzyBond {
    address public protocolFeeDestination;
    uint256 public constant PROTOCOL_FEE_PERCENT = 25000000000000000; // 2.5%
    uint256 public constant SUBJECT_FEE_PERCENT = 25000000000000000; // 2.5%

    struct Subject {
        uint128 keySupply;
        uint128 reserveBalance; // Tracked for internal logic, but ETH isn't locked here long-term
        bool active;
    }

    mapping(bytes32 => Subject) public subjects;
    mapping(address => mapping(bytes32 => uint256)) public keysBalance;
    
    event Trade(address indexed trader, bytes32 indexed subjectId, bool isBuy, uint256 keyAmount, uint256 ethAmount, uint256 protocolEthAmount, uint256 subjectEthAmount, uint256 supply);

    error SubjectNotActive();
    error InsufficientFunds();
    error InsufficientKeys();
    error UnableToSendFunds();

    constructor() {
        protocolFeeDestination = msg.sender;
    }

    function setFeeDestination(address _feeDestination) public {
        require(msg.sender == protocolFeeDestination, "Only owner");
        protocolFeeDestination = _feeDestination;
    }

    function getPrice(uint256 supply, uint256 amount) public pure returns (uint256) {
        unchecked {
            uint256 sum1 = supply == 0 ? 0 : (supply - 1 )* (supply) * (2 * (supply - 1) + 1) / 6;
            uint256 sum2 = supply == 0 && amount == 1 ? 0 : (supply - 1 + amount) * (supply + amount) * (2 * (supply - 1 + amount) + 1) / 6;
            uint256 summation = sum2 - sum1;
            return summation * 1 ether / 16000; // Linear Quadratic Curve similar to Friend.tech
        }
    }

    function getBuyPrice(bytes32 subjectId, uint256 amount) public view returns (uint256) {
        return getPrice(subjects[subjectId].keySupply, amount);
    }

    function getSellPrice(bytes32 subjectId, uint256 amount) public view returns (uint256) {
        return getPrice(subjects[subjectId].keySupply - amount, amount);
    }

    function getBuyPriceAfterFee(bytes32 subjectId, uint256 amount) public view returns (uint256) {
        uint256 price = getBuyPrice(subjectId, amount);
        uint256 protocolFee = price * PROTOCOL_FEE_PERCENT / 1 ether;
        uint256 subjectFee = price * SUBJECT_FEE_PERCENT / 1 ether;
        return price + protocolFee + subjectFee;
    }

    function getSellPriceAfterFee(bytes32 subjectId, uint256 amount) public view returns (uint256) {
        uint256 price = getSellPrice(subjectId, amount);
        uint256 protocolFee = price * PROTOCOL_FEE_PERCENT / 1 ether;
        uint256 subjectFee = price * SUBJECT_FEE_PERCENT / 1 ether;
        return price - protocolFee - subjectFee;
    }

    function buyKeys(bytes32 subjectId, uint256 amount) external payable {
        Subject storage subject = subjects[subjectId];
        // Auto-activate for testing simplicity in hackathon
        if (!subject.active) subject.active = true;

        uint256 price = getPrice(subject.keySupply, amount);
        uint256 protocolFee = price * PROTOCOL_FEE_PERCENT / 1 ether;
        uint256 subjectFee = price * SUBJECT_FEE_PERCENT / 1 ether;

        if (msg.value < price + protocolFee + subjectFee) revert InsufficientFunds();

        subject.keySupply += uint128(amount);
        keysBalance[msg.sender][subjectId] += amount;

        emit Trade(msg.sender, subjectId, true, amount, price, protocolFee, subjectFee, subject.keySupply);
        
        // Fee Distribution (Automatic - No Custody)
        (bool success1, ) = protocolFeeDestination.call{value: protocolFee}("");
        (bool success2, ) = protocolFeeDestination.call{value: subjectFee}(""); // For now, subject fee also goes to protocol until subject claims profile
        if (!success1 || !success2) revert UnableToSendFunds();

        uint256 refund = msg.value - (price + protocolFee + subjectFee);
        if (refund > 0) payable(msg.sender).transfer(refund);
    }

    function sellKeys(bytes32 subjectId, uint256 amount) external {
        Subject storage subject = subjects[subjectId];
        
        if (keysBalance[msg.sender][subjectId] < amount) revert InsufficientKeys();

        uint256 price = getPrice(subject.keySupply - amount, amount);
        uint256 protocolFee = price * PROTOCOL_FEE_PERCENT / 1 ether;
        uint256 subjectFee = price * SUBJECT_FEE_PERCENT / 1 ether;

        subject.keySupply -= uint128(amount);
        keysBalance[msg.sender][subjectId] -= amount;

        uint256 netPayout = price - protocolFee - subjectFee;
        
        // Fee Distribution
        (bool success1, ) = protocolFeeDestination.call{value: protocolFee}("");
        (bool success2, ) = protocolFeeDestination.call{value: subjectFee}("");
        (bool success3, ) = msg.sender.call{value: netPayout}("");
        
        if (!success1 || !success2 || !success3) revert UnableToSendFunds();

        emit Trade(msg.sender, subjectId, false, amount, price, protocolFee, subjectFee, subject.keySupply);
    }
}
