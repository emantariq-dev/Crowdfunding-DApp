// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

/// @title KYCRegistry_EmanTariq - simple on-chain KYC gate for campaign creators
contract KYCRegistry_EmanTariq {
    struct KYC {
        string name;
        string cnic;       // store as string to avoid losing leading zeros
        bool approved;
        bool rejected;
        uint64 updatedAt;
    }

    address public immutable admin;
    mapping(address => KYC) private _kyc;

    event KYCSubmitted(address indexed user, string name, string cnic);
    event KYCApproved(address indexed user, string name, string cnic);
    event KYCRejected(address indexed user, string name, string cnic);

    error OnlyAdmin();
    error AlreadySubmitted();
    error NotSubmitted();

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        if (msg.sender != admin) revert OnlyAdmin();
        _;
    }

    function submitKYC(string calldata name, string calldata cnic) external {
        KYC storage k = _kyc[msg.sender];
        if (bytes(k.name).length != 0) revert AlreadySubmitted();
        _kyc[msg.sender] = KYC({
            name: name,
            cnic: cnic,
            approved: false,
            rejected: false,
            updatedAt: uint64(block.timestamp)
        });
        emit KYCSubmitted(msg.sender, name, cnic);
    }

    function approve(address user) external onlyAdmin {
        KYC storage k = _get(user);
        k.approved = true;
        k.rejected = false;
        k.updatedAt = uint64(block.timestamp);
        emit KYCApproved(user, k.name, k.cnic);
    }

    function reject(address user) external onlyAdmin {
        KYC storage k = _get(user);
        k.approved = false;
        k.rejected = true;
        k.updatedAt = uint64(block.timestamp);
        emit KYCRejected(user, k.name, k.cnic);
    }

    function isVerified(address user) external view returns (bool) {
        return _kyc[user].approved && !_kyc[user].rejected;
    }

    function getKYC(address user) external view returns (KYC memory) {
        return _kyc[user];
    }

    function isAdmin(address a) external view returns (bool) {
        return a == admin;
    }

    function _get(address user) internal view returns (KYC storage) {
        KYC storage k = _kyc[user];
        if (bytes(k.name).length == 0) revert NotSubmitted();
        return k;
    }
}
