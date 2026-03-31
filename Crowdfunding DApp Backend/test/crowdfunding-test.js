const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Crowdfunding_EmanTariq", () => {
  let kyc, cf, admin, creator, anon;
  beforeEach(async () => {
    [admin, creator, anon] = await ethers.getSigners();

    const KYC = await ethers.getContractFactory("KYCRegistry_EmanTariq", admin);
    kyc = await KYC.deploy();

    const CF = await ethers.getContractFactory("Crowdfunding_EmanTariq", admin);
    cf = await CF.deploy(await kyc.getAddress());
  });

  it("only verified or admin can create campaign", async () => {
    await expect(
      cf.connect(creator).createCampaign("X", "Y", ethers.parseEther("1"))
    ).to.be.revertedWithCustomError(cf, "CreationNotAllowed");

    await kyc.connect(creator).submitKYC("Creator", "2222");
    await kyc.approve(creator.address);

    await expect(
      cf.connect(creator).createCampaign("A", "B", ethers.parseEther("1"))
    ).to.emit(cf, "CampaignCreated");
  });

  it("anyone can contribute; auto-complete when goal reached; withdraw works", async () => {
    // Admin can create even without KYC
    await expect(
      cf.connect(admin).createCampaign("Admin Camp", "desc", ethers.parseEther("1"))
    ).to.emit(cf, "CampaignCreated");

    const id = 1;

    // anon (no KYC) contributes
    await expect(
      cf.connect(anon).contribute(id, { value: ethers.parseEther("0.5") })
    ).to.emit(cf, "Contributed");

    await expect(
      cf.connect(anon).contribute(id, { value: ethers.parseEther("0.5") })
    ).to.emit(cf, "GoalReached");

    // only creator (admin) can withdraw, and only after goal reached
    const before = await ethers.provider.getBalance(admin.address);
    const tx = await cf.connect(admin).withdraw(id);
    const r = await tx.wait();
    const gas = r.gasUsed * r.gasPrice;
    const after = await ethers.provider.getBalance(admin.address);

    // after ≈ before + 1 ETH - gas
    expect(after).to.be.closeTo(before + ethers.parseEther("1") - gas, ethers.parseEther("0.001"));
  });
});
