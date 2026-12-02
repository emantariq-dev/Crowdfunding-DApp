# Crowdfunding DApp – Decentralized Fundraising Platform

---

## 🔹 Description

This project is a **Decentralized Crowdfunding DApp** developed using **Solidity, Hardhat, and React.js**.  

The system allows users to **create and fund campaigns transparently** on the blockchain. It includes a **KYC verification system** to ensure only verified users can start campaigns, while all contributions and withdrawals are handled securely through **MetaMask**.

---

## 🔹 Features

- **KYC Verification**  
  Users submit KYC documents which are approved or rejected by the admin.  

- **Campaign Creation**  
  Users can create campaigns with a title, description, and fundraising goal in ETH.  

- **Real-Time Campaign Listing**  
  View all active campaigns with progress tracking toward goals.  

- **Contributions**  
  Any user can contribute to campaigns via MetaMask.  

- **Automatic Status Updates**  
  Campaign status updates automatically when the fundraising goal is reached.  

- **Withdraw Funds**  
  Campaign creators can withdraw raised funds securely through smart contracts.  

- **MetaMask Integration**  
  All transactions—including contributions and withdrawals—are handled via MetaMask.  

- **User-Friendly Interface**  
  React-based frontend with live updates and real-time interaction.

---


---

## 🔹 Application Screenshots

### 1. KYC Submission
![KYC Submission](screenshots/KYC-Submission.png)

### 2. KYC Approval
![KYC Approval](screenshots/KYC-Approval.png)

### 3. Campaign Creation and Listing
![Campaign Creation and Listing](screenshots/Campaign%20Creation%20and%20Listing.png)

### 4. Contributions
![Contributions](screenshots/Contributions.png)

### 5. Withdraw Funds
![Withdraw Funds](screenshots/Withdraw%20Funds.png)

---


## 🔹 Working

### KYC System

- **KYC Submission:** Users submit their verification details through the DApp.  
- **KYC Approval:** Admin reviews and approves/rejects KYC requests to control campaign creation access.

### Campaign Creation and Listing

- Verified users can create campaigns specifying a **title, description, and funding goal**.  
- Campaigns are displayed in real-time on the frontend, showing **progress bars** and contribution stats.

### Contributions

- Any user can contribute ETH to campaigns via MetaMask.  
- Contributions are **recorded on-chain**, ensuring transparency.

### Withdraw Funds

- Once a campaign reaches its goal, the creator can withdraw funds directly to their wallet.  
- Smart contracts ensure that withdrawals are **secure and only accessible by the campaign creator**.

---

## 🔹 Tech Stack

- **Blockchain & Smart Contracts:** Solidity, Hardhat  
- **Frontend:** React.js  
- **Wallet Integration:** MetaMask  
- **Programming Language:** JavaScript / TypeScript  
- **Deployment:** Ethereum Testnet / Local Blockchain (Hardhat)

---

## 🔹 Installation

# Clone repo
git clone https://github.com/emantariq-dev/Crowdfunding-DApp.git
cd Crowdfunding-DApp

# Backend: install & deploy contracts
cd Crowdfunding\ DApp\ Backend
npm install
npx hardhat compile
npx hardhat run scripts/deploy.js --network localhost

# Frontend: install & start React app
cd ../Crowdfunding\ DApp\ Frontend
npm install
npm start
