# Crowdfunding DApp – Decentralized Fundraising Platform

**A Blockchain-Based Crowdfunding Application with KYC Verification and Smart Contract-Powered Transactions**

## Project Overview

Crowdfunding DApp is a decentralized fundraising platform developed using **Solidity, Hardhat, and React.js**. It enables users to create fundraising campaigns, contribute ETH, and manage campaign funds through blockchain-based smart contracts.

The application incorporates a **Know Your Customer (KYC) verification workflow** to control campaign creation access. Users submit verification requests, which administrators review and approve or reject before campaign creation is permitted.

By integrating Ethereum-compatible smart contracts with MetaMask, the platform supports transparent contribution records and controlled fund withdrawals without relying on a traditional centralized payment-processing workflow.

The project demonstrates the integration of blockchain development, smart contract functionality, wallet connectivity, frontend development, and access-controlled application workflows.

---

## Table of Contents

1. [Key Features](#key-features)
2. [System Workflow](#system-workflow)
3. [Technology Stack](#technology-stack)
4. [Application Screenshots](#application-screenshots)
5. [Installation and Setup](#installation-and-setup)
6. [Running the Application](#running-the-application)
7. [Project Highlights](#project-highlights)

---

## Key Features

### 1. KYC Verification and Access Control

- Allow users to submit KYC verification requests.
- Provide administrative functionality to review submitted requests.
- Support approval and rejection of verification requests.
- Restrict campaign creation to users with approved KYC status.

### 2. Campaign Creation and Management

- Allow verified users to create fundraising campaigns.
- Define campaign titles, descriptions, and fundraising goals in ETH.
- Display available campaigns through the frontend.
- Track campaign progress and contribution information.

### 3. Blockchain-Based Contributions

- Allow users to contribute ETH to fundraising campaigns.
- Integrate MetaMask for wallet connectivity and transaction authorization.
- Record contributions through smart contract transactions.
- Provide transparent, blockchain-recorded contribution activity.

### 4. Campaign Progress and Status Tracking

- Display campaign progress toward fundraising goals.
- Track contributions and fundraising status.
- Update campaign status when the configured fundraising goal is reached.

### 5. Secure Fund Withdrawal

- Allow campaign creators to withdraw eligible funds after the fundraising goal is reached.
- Enforce creator-based withdrawal authorization through smart contract logic.
- Process withdrawals through blockchain transactions.

### 6. MetaMask Integration

- Connect user wallets to the decentralized application.
- Use MetaMask to authorize blockchain transactions.
- Support wallet-based contributions and withdrawals.
- Provide transaction interaction between the React frontend and smart contracts.

---

## System Workflow

The application combines KYC verification, campaign management, and blockchain-based financial transactions into a single workflow.

### 1. KYC Verification

1. A user submits a KYC verification request through the application.
2. The administrator reviews the submitted verification details.
3. The administrator approves or rejects the request.
4. Approved users become eligible to create fundraising campaigns.

### 2. Campaign Creation

1. An approved user connects their wallet through MetaMask.
2. The user enters a campaign title, description, and fundraising goal.
3. The campaign creation transaction is submitted to the smart contract.
4. The campaign becomes available for users to view and support.

### 3. Contributions

1. Users browse the available fundraising campaigns.
2. A user selects a campaign and specifies an ETH contribution.
3. MetaMask prompts the user to authorize the transaction.
4. The contribution is processed through the smart contract and recorded on the blockchain.
5. Campaign progress is updated based on the recorded contributions.

### 4. Fund Withdrawal

1. The campaign reaches its configured fundraising goal.
2. The campaign creator initiates a withdrawal.
3. The smart contract enforces the withdrawal conditions and creator authorization.
4. The withdrawal is processed as a blockchain transaction.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Smart Contract Development | Solidity |
| Blockchain Development Framework | Hardhat |
| Frontend | React.js |
| Programming Languages | JavaScript / TypeScript |
| Wallet Integration | MetaMask |
| Blockchain Transactions | Ethereum-compatible blockchain |
| Local Development Environment | Hardhat Network |

---

## Application Screenshots

The following screenshots demonstrate the application's KYC workflow, campaign management functionality, contribution process, and fund withdrawal interface.

### 1. KYC Submission

<p align="center">
  <img src="screenshots/KYC-Submission.png" width="85%" alt="KYC Submission Interface">
</p>

<p align="center">
  <sub>User KYC submission interface.</sub>
</p>

### 2. KYC Approval

<p align="center">
  <img src="screenshots/KYC-Approval.png" width="85%" alt="KYC Approval Interface">
</p>

<p align="center">
  <sub>Administrative KYC review and approval interface.</sub>
</p>

### 3. Campaign Creation and Listing

<p align="center">
  <img src="screenshots/Campaign%20Creation%20and%20Listing.png" width="85%" alt="Campaign Creation and Listing">
</p>

<p align="center">
  <sub>Campaign creation and fundraising campaign listing.</sub>
</p>

### 4. Contributions

<p align="center">
  <img src="screenshots/Contributions.png" width="85%" alt="Campaign Contributions">
</p>

<p align="center">
  <sub>Campaign contribution functionality.</sub>
</p>

### 5. Fund Withdrawal

<p align="center">
  <img src="screenshots/Withdraw%20Funds.png" width="85%" alt="Fund Withdrawal Interface">
</p>

<p align="center">
  <sub>Campaign creator fund withdrawal interface.</sub>
</p>

---

## Installation and Setup

Follow the steps below to set up the project in a local development environment.

### Prerequisites

Ensure the following tools are installed:

- [Node.js and npm](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [MetaMask](https://metamask.io/) browser extension

### 1. Clone the Repository

```bash
git clone https://github.com/emantariq-dev/Crowdfunding-DApp.git
```

### 2. Navigate to the Project Directory

```bash
cd Crowdfunding-DApp
```

### 3. Install Backend Dependencies

Navigate to the backend directory:

```bash
cd "Crowdfunding DApp Backend"
```

Install the required dependencies:

```bash
npm install
```

### 4. Start the Local Blockchain

Open a terminal in the backend directory and start the local Hardhat blockchain:

```bash
npx hardhat node
```

Keep this terminal running. Hardhat will provide local blockchain accounts and network information for development.

### 5. Compile the Smart Contracts

Open another terminal in the backend directory and execute:

```bash
npx hardhat compile
```

This compiles the Solidity smart contracts using the project's Hardhat configuration.

### 6. Deploy the Smart Contracts

With the local Hardhat node running, execute:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

This runs the deployment script against the local blockchain.

Keep the deployed contract address available for the frontend configuration.

### 7. Install Frontend Dependencies

Open another terminal and navigate to the frontend directory from the repository root:

```bash
cd "Crowdfunding DApp Frontend"
```

Install the frontend dependencies:

```bash
npm install
```

---

## Running the Application

### 1. Start the Local Blockchain

Ensure the Hardhat node is running:

```bash
npx hardhat node
```

### 2. Deploy the Smart Contracts

From the backend directory, deploy the contracts:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 3. Configure the Frontend

Ensure the frontend is configured with the deployed smart contract address and the appropriate local blockchain network settings.

Connect MetaMask to the local Hardhat network and use an account provided by the local development environment.

### 4. Start the React Application

Navigate to the frontend directory:

```bash
cd "Crowdfunding DApp Frontend"
```

Start the development server:

```bash
npm start
```

The React application will launch using its configured development server.

---
