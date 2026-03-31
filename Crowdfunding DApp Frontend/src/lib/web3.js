import { BrowserProvider, Contract, formatEther } from "ethers";
import KYC_ABI from "../contract/KYCRegistry_EmanTariq.abi.json";
import CF_ABI from "../contract/Crowdfunding_EmanTariq.abi.json";
import ADDRS from "../contract/addresses.json";

export async function getProvider() {
  if (!window.ethereum) throw new Error("MetaMask not found");
  return new BrowserProvider(window.ethereum);
}

export async function connectWallet() {
  const provider = await getProvider();
  const accounts = await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  const balanceWei = await provider.getBalance(accounts[0]);
  return { provider, signer, account: accounts[0], balanceEth: formatEther(balanceWei) };
}

export function getContracts(signerOrProvider) {
  const kyc = new Contract(ADDRS.KYCRegistry_EmanTariq, KYC_ABI, signerOrProvider);
  const cf = new Contract(ADDRS.Crowdfunding_EmanTariq, CF_ABI, signerOrProvider);
  return { kyc, cf };
}
