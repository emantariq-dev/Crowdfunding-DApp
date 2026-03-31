import { useState } from "react";
import { parseEther } from "ethers";
import { toast } from "react-toastify";

export default function CreateCampaign({ signer, cf, canCreate }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [goalEth, setGoalEth] = useState("");

  const create = async () => {
    try {
      const goalWei = parseEther(String(goalEth || "0"));
      const tx = await cf.connect(signer).createCampaign(title, desc, goalWei);
      toast.info("Creating campaign...");
      await tx.wait();
      toast.success("Campaign created!");
      setTitle("");
      setDesc("");
      setGoalEth("");
    } catch (e) {
      toast.error(e?.shortMessage || e.message);
    }
  };

  return (
    <div className="card card-neo card-create">
      <div className="card-header">Create Campaign</div>
      <div className="card-body">
        {!canCreate && (
          <div className="alert alert-warning mb-3">
            Only <strong>KYC-approved users or admin</strong> can create campaigns.
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Title</label>
          <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            rows={3}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
        </div>

        <div className="form-group input-eth">
          <div className="input-group">
            <span className="input-group-text">ETH</span>
            <input
              className="form-control"
              value={goalEth}
              onChange={(e) => setGoalEth(e.target.value)}
              placeholder="e.g. 1.5"
            />
          </div>
        </div>

        <div className="action-row">
          <button className="btn btn-success" disabled={!canCreate} onClick={create}>
            Create
          </button>
        </div>
      </div>
    </div>
  );
}
