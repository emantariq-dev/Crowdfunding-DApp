const path = require("path");
const fs = require("fs");
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const KYC = await hre.ethers.getContractFactory("KYCRegistry_EmanTariq");   // <-- must match contract name
  const kyc = await KYC.deploy();
  await kyc.waitForDeployment();

  const CF = await hre.ethers.getContractFactory("Crowdfunding_EmanTariq");    // <-- must match contract name
  const cf = await CF.deploy(await kyc.getAddress());
  await cf.waitForDeployment();

  const addresses = {
    KYCRegistry_EmanTariq: await kyc.getAddress(),
    Crowdfunding_EmanTariq: await cf.getAddress(),
  };

  // WRITE TO YOUR REAL FRONTEND PATH:
  const outDir = path.resolve(
    "Crowdfunding DApp Frontend", "src", "contract"
  );
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "addresses.json"), JSON.stringify(addresses, null, 2));

  // safer: read artifacts by contract name (no brittle paths)
  const kycArtifact = await hre.artifacts.readArtifact("KYCRegistry_EmanTariq");
  const cfArtifact  = await hre.artifacts.readArtifact("Crowdfunding_EmanTariq");

  fs.writeFileSync(path.join(outDir, "KYCRegistry_EmanTariq.abi.json"), JSON.stringify(kycArtifact.abi, null, 2));
  fs.writeFileSync(path.join(outDir, "Crowdfunding_EmanTariq.abi.json"), JSON.stringify(cfArtifact.abi, null, 2));

  console.log("Deployed contracts:", addresses);
  console.log("ABIs + addresses saved to", outDir);
}

main().catch((e) => { console.error(e); process.exit(1); });
