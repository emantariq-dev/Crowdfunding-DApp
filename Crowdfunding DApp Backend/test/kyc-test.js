const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("KYCRegistry_EmanTariq", () => {
  let kyc, admin, u1, u2;
  beforeEach(async () => {
    [admin, u1, u2] = await ethers.getSigners();
    const KYC = await ethers.getContractFactory("KYCRegistry_EmanTariq", admin);
    kyc = await KYC.deploy();
  });

  it("user submits & admin approves", async () => {
    await expect(kyc.connect(u1).submitKYC("Eman Tariq", "35202-1234567-8"))
      .to.emit(kyc, "KYCSubmitted");

    expect(await kyc.isVerified(u1.address)).to.equal(false);

    await expect(kyc.approve(u1.address)).to.emit(kyc, "KYCApproved");
    expect(await kyc.isVerified(u1.address)).to.equal(true);
  });

  it("only admin can approve/reject", async () => {
    await kyc.connect(u1).submitKYC("U1", "11111");
    await expect(kyc.connect(u1).approve(u1.address)).to.be.revertedWithCustomError(kyc, "OnlyAdmin");
  });

  it("reject flips verification to false", async () => {
    await kyc.connect(u1).submitKYC("U1", "11111");
    await kyc.approve(u1.address);
    expect(await kyc.isVerified(u1.address)).to.equal(true);
    await kyc.reject(u1.address);
    expect(await kyc.isVerified(u1.address)).to.equal(false);
  });
});
