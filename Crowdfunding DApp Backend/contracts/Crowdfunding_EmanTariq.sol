// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

interface IKYCRegistry {
    function isVerified(address user) external view returns (bool);
    function isAdmin(address a) external view returns (bool);
}

/// @title Crowdfunding_EmanTariq - campaigns gated by on-chain KYC for creators
contract Crowdfunding_EmanTariq {
    struct Campaign {
        uint256 id;
        string title;
        string description;
        uint256 goal;       // in wei
        uint256 raised;     // in wei
        address creator;
        bool active;        // true = Active; false = Completed
        bool withdrawn;     // true after funds are withdrawn
    }

    IKYCRegistry public immutable kyc;
    uint256 public nextId;
    mapping(uint256 => Campaign) public campaigns;

    event CampaignCreated(
        uint256 indexed id,
        address indexed creator,
        string title,
        uint256 goal
    );
    event Contributed(
        uint256 indexed id,
        address indexed contributor,
        uint256 amount,
        uint256 newTotal
    );
    event GoalReached(uint256 indexed id, uint256 totalRaised);
    event Withdrawn(uint256 indexed id, address indexed to, uint256 amount);

    error NotCreator();
    error NotWithdrawable();
    error CreationNotAllowed();
    error CampaignNotActive();

    constructor(address kycRegistry) {
        kyc = IKYCRegistry(kycRegistry);
    }

    function createCampaign(
        string calldata title,
        string calldata description,
        uint256 goalInEth
    ) external {
        // Only KYC-approved users or KYC admin can create
        bool allowed = kyc.isVerified(msg.sender) || kyc.isAdmin(msg.sender);
        if (!allowed) revert CreationNotAllowed();

        uint256 id = ++nextId;
        uint256 goalWei = goalInEth; // expect already in wei from frontend OR convert here:
        // If you want ETH input (e.g., "1" = 1 ETH), pass goal in wei in frontend using parseEther.

        campaigns[id] = Campaign({
            id: id,
            title: title,
            description: description,
            goal: goalWei,
            raised: 0,
            creator: msg.sender,
            active: true,
            withdrawn: false
        });

        emit CampaignCreated(id, msg.sender, title, goalWei);
    }

    function contribute(uint256 id) external payable {
        Campaign storage c = campaigns[id];
        if (!c.active) revert CampaignNotActive();
        require(msg.value > 0, "Zero contribution");

        c.raised += msg.value;
        emit Contributed(id, msg.sender, msg.value, c.raised);

        if (c.raised >= c.goal) {
            c.active = false; // completed
            emit GoalReached(id, c.raised);
        }
    }

    function withdraw(uint256 id) external {
        Campaign storage c = campaigns[id];

        if (msg.sender != c.creator) revert NotCreator();
        if (c.withdrawn || c.raised < c.goal) revert NotWithdrawable();

        c.withdrawn = true;
        (bool ok, ) = c.creator.call{value: c.raised}("");
        require(ok, "Transfer failed");
        emit Withdrawn(id, c.creator, c.raised);
    }

    // Helpers for frontend
    function getCampaign(uint256 id) external view returns (Campaign memory) {
        return campaigns[id];
    }

    function allCampaigns() external view returns (Campaign[] memory list) {
        list = new Campaign[](nextId);
        for (uint256 i = 1; i <= nextId; i++) {
            list[i - 1] = campaigns[i];
        }
    }
}
