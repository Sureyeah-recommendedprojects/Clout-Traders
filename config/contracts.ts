export const OZY_BOND_ADDRESS = "0x15a9e9e91DfF2e9065e113b0Fc6CD585Fd95AbE2";

export const OZY_BOND_ABI = [
    {
        "inputs": [
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "buyKeys",
        "outputs": [],
        "stateMutability": "payable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "sellKeys",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "getBuyPriceAfterFee",
        "outputs": [
            { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" },
            { "internalType": "uint256", "name": "amount", "type": "uint256" }
        ],
        "name": "getSellPriceAfterFee",
        "outputs": [
            { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "address", "name": "holder", "type": "address" },
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" }
        ],
        "name": "keysBalance",
        "outputs": [
            { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            { "internalType": "bytes32", "name": "subjectId", "type": "bytes32" }
        ],
        "name": "subjects",
        "outputs": [
            { "internalType": "uint128", "name": "keySupply", "type": "uint128" },
            { "internalType": "uint128", "name": "reserveBalance", "type": "uint128" },
            { "internalType": "bool", "name": "active", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    }
];
