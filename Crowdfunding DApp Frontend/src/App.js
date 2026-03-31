import { useEffect, useState } from "react";

// CSS & UI libs
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// Components
import Header from "./components/Header";
import KYCPanel from "./components/KYCPanel";
import CreateCampaign from "./components/CreateCampaign";
import CampaignList from "./components/CampaignList";

// Web3 helpers
import { connectWallet, getContracts } from "./lib/web3";

export default function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [balanceEth, setBalanceEth] = useState("0");

  const [kyc, setKyc] = useState(null);
  const [cf, setCf] = useState(null);

  const [isAdmin, setIsAdmin] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Connect wallet + wire contracts
  const connect = async () => {
    try {
      const res = await connectWallet();
      setProvider(res.provider);
      setSigner(res.signer);
      setAccount(res.account);
      setBalanceEth(res.balanceEth);

      const { kyc, cf } = getContracts(res.signer);
      setKyc(kyc);
      setCf(cf);
      toast.success("Wallet connected");
    } catch (e) {
      toast.error(e?.message || "Failed to connect wallet");
    }
  };

  // Refresh KYC status (admin/verified)
  const refreshKycStatus = async () => {
    try {
      if (!kyc || !account) return;
      const [admin, verified] = await Promise.all([
        kyc.isAdmin(account),
        kyc.isVerified(account),
      ]);
      setIsAdmin(admin);
      setIsVerified(verified);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (!provider) return;
    refreshKycStatus();
  }, [provider, kyc, account]);

  // React to MetaMask account/network changes
  useEffect(() => {
    if (!window.ethereum) return;
    const onAccountsChanged = () => window.location.reload();
    const onChainChanged = () => window.location.reload();
    window.ethereum.on("accountsChanged", onAccountsChanged);
    window.ethereum.on("chainChanged", onChainChanged);
    return () => {
      window.ethereum.removeListener("accountsChanged", onAccountsChanged);
      window.ethereum.removeListener("chainChanged", onChainChanged);
    };
  }, []);

  return (
    <>
      <Header
        account={account}
        balanceEth={balanceEth}
        studentName="Eman Tariq"
        roll="21i-2773"
      />

      <main className="container my-4">
        {!account ? (
          <div className="alert alert-info d-flex justify-content-between align-items-center">
            <div>Connect MetaMask to start using the DApp.</div>
            <button className="btn btn-primary" onClick={connect}>
              Connect Wallet
            </button>
          </div>
        ) : (
          kyc &&
          cf && (
            <div className="row g-3">
              <div className="col-lg-4">
                <KYCPanel
                  signer={signer}
                  kyc={kyc}
                  account={account}
                  isAdmin={isAdmin}
                  refreshKycStatus={refreshKycStatus}
                />
              </div>

              <div className="col-lg-8">
                <CreateCampaign
                  signer={signer}
                  cf={cf}
                  canCreate={isVerified || isAdmin}
                />
                <div className="my-3" />
                <CampaignList signer={signer} cf={cf} account={account} />
              </div>
            </div>
          )
        )}
      </main>

      <ToastContainer position="bottom-right" />
    </>
  );
}
