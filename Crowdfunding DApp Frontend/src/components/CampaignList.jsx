import { useEffect, useState } from "react";
import { formatEther, parseEther } from "ethers";
import { toast } from "react-toastify";

export default function CampaignList({ signer, cf, account }) {
  const [list, setList] = useState([]);
  const [amounts, setAmounts] = useState({});

  const load = async () => {
    try {
      const items = await cf.allCampaigns();
      setList(items);
    } catch {
      setList([]);
    }
  };

  useEffect(() => { if (cf) load(); }, [cf]);

  const contribute = async (id) => {
    try {
      const val = amounts[id];
      if (!val || Number(val) <= 0) return toast.error("Enter contribution in ETH");
      const wei = parseEther(String(val));
      const tx = await cf.connect(signer).contribute(id, { value: wei });
      toast.info("Contributing...");
      await tx.wait();
      toast.success("Contribution confirmed.");
      setAmounts((a) => ({ ...a, [id]: "" }));
      await load();
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  const withdraw = async (id) => {
    try {
      const tx = await cf.connect(signer).withdraw(id);
      toast.info("Withdrawing...");
      await tx.wait();
      toast.success("Withdrawn!");
      await load();
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  return (
    <div className="card card-neo card-list mt-3 mt-lg-0">
      <div className="card-header">Campaigns</div>
      <div className="card-body">
        {(!list || list.length === 0) && (
          <div className="empty-state">
            <span className="emoji">🔍</span> No campaigns yet.
          </div>
        )}

        <div className="row g-3">
          {list.map((c) => {
            const id = Number(c.id);
            const raisedEth = parseFloat(formatEther(c.raised));
            const goalEth = parseFloat(formatEther(c.goal));
            const pct = Math.min(100, goalEth > 0 ? (raisedEth / goalEth) * 100 : 0);

            const mine = account && account.toLowerCase() === c.creator.toLowerCase();
            const canWithdraw = mine && !c.active && !c.withdrawn && (c.raised >= c.goal);

            const status = c.withdrawn
              ? <span className="badge badge-soft withdraw">Withdrawn</span>
              : (c.active
                ? <span className="badge badge-soft active">Active</span>
                : <span className="badge badge-soft complete">Completed</span>);

            return (
              <div className="col-md-6" key={id}>
                <div className="card h-100 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <h5 className="card-title mb-0">{c.title}</h5>
                      {status}
                    </div>

                    <div className="text-muted small mb-2">{c.description}</div>
                    <div className="mb-2"><strong>Creator:</strong> {c.creator}</div>
                    <div className="mb-2">
                      <strong>Raised:</strong> {raisedEth.toFixed(4)} / {goalEth.toFixed(4)} ETH
                    </div>

                    <div className="progress progress-thin mb-3">
                      <div className="progress-bar bg-success" style={{ width: `${pct}%` }} />
                    </div>

                    <div className="mt-auto">
                      <div className="input-group input-eth">
                        <span className="input-group-text">ETH</span>
                        <input
                          type="number"
                          min="0"
                          step="0.0001"
                          className="form-control"
                          placeholder="0.05"
                          value={amounts[id] ?? ""}
                          onChange={(e) =>
                            setAmounts((a) => ({ ...a, [id]: e.target.value }))
                          }
                          disabled={!c.active}
                        />
                        <button
                          className="btn btn-primary"
                          onClick={() => contribute(id)}
                          disabled={!c.active}
                        >
                          Contribute
                        </button>

                        {canWithdraw && (
                          <button className="btn btn-warning" onClick={() => withdraw(id)}>
                            Withdraw
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3">
          <button className="btn btn-outline-secondary" onClick={load}>Refresh</button>
        </div>
      </div>
    </div>
  );
}
