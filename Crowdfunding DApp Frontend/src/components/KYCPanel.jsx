import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function KYCPanel({
  signer,
  kyc,
  account,
  isAdmin,
  refreshKycStatus,
}) {
  const [name, setName] = useState("");
  const [cnic, setCnic] = useState("");
  const [myKyc, setMyKyc] = useState(null);
  const [lookup, setLookup] = useState("");

  const loadMine = async () => {
    if (!kyc || !account) return;
    try {
      const k = await kyc.getKYC(account);
      setMyKyc(k);
    } catch {
      setMyKyc(null);
    }
  };

  useEffect(() => { loadMine(); }, [kyc, account]);

  const submit = async () => {
    try {
      const tx = await kyc.connect(signer).submitKYC(name, cnic);
      toast.info("Submitting KYC...");
      await tx.wait();
      toast.success("KYC submitted!");
      setName("");
      setCnic("");
      await loadMine();
      await refreshKycStatus?.();
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  const approve = async (addr) => {
    try {
      const tx = await kyc.connect(signer).approve(addr);
      toast.info("Approving...");
      await tx.wait();
      toast.success("Approved!");
      if (addr && account && addr.toLowerCase() === account.toLowerCase()) await loadMine();
      await refreshKycStatus?.();
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  const reject = async (addr) => {
    try {
      const tx = await kyc.connect(signer).reject(addr);
      toast.info("Rejecting...");
      await tx.wait();
      toast.success("Rejected.");
      if (addr && account && addr.toLowerCase() === account.toLowerCase()) await loadMine();
      await refreshKycStatus?.();
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  const StatusBadge = () => {
    const approved = myKyc?.approved;
    const rejected = myKyc?.rejected;
    if (!myKyc || (!approved && !rejected))
      return <span className="badge badge-soft pending">Pending</span>;
    if (approved) return <span className="badge badge-soft active">Approved</span>;
    return <span className="badge badge-soft rejected">Rejected</span>;
  };

  return (
    <div className="card card-neo card-kyc">
      <div className="card-header">KYC (Name + CNIC)</div>
      <div className="card-body">
        <div className="form-group">
          <label className="form-label">Full Name (approve your full name)</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Eman Tariq"
          />
        </div>

        <div className="form-group">
          <label className="form-label">CNIC</label>
          <input
            className="form-control"
            value={cnic}
            onChange={(e) => setCnic(e.target.value)}
            placeholder="35202-XXXXXXX-X"
          />
        </div>

        <div className="action-row mb-2">
          <button className="btn btn-primary" onClick={submit}>Submit KYC</button>
        </div>

        <hr />

        <div className="small kyc-inline">
          <strong>My KYC:</strong>&nbsp;
          {myKyc ? (
            <>
              Name: {myKyc.name || "-"} | CNIC: {myKyc.cnic || "-"} | <StatusBadge />
            </>
          ) : (
            "Not submitted"
          )}
        </div>

        {isAdmin && (
          <>
            <hr />
            <div className="input-group">
              <input
                className="form-control"
                placeholder="0xUser..."
                value={lookup}
                onChange={(e) => setLookup(e.target.value)}
              />
              <button
                className="btn btn-outline-secondary"
                onClick={async () => {
                  try {
                    const k = await kyc.getKYC(lookup);
                    toast.info(`name=${k.name || "-"} | approved=${k.approved}`);
                  } catch {
                    toast.error("No submission / invalid address");
                  }
                }}
              >
                View
              </button>
              <button className="btn btn-approve text-white" onClick={() => approve(lookup)}>
                Approve
              </button>
              <button className="btn btn-reject text-white" onClick={() => reject(lookup)}>
                Reject
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
