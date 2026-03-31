export default function Header({
  account,
  balanceEth,
  studentName = "Eman Tariq",
  roll = "21i-2773",
}) {
  const short = (addr) =>
    addr ? addr.slice(0, 6) + "..." + addr.slice(-4) : "Not connected";

  return (
    <header className="app-header px-5 py-4 d-flex justify-content-between align-items-center">
      <h5 className="m-0">Crowdfunding DApp — Developed by {studentName}, Roll {roll}</h5>

      <div className="header-wallet">
        <span className={`chip ${account ? "is-connected" : "is-disconnected"}`}>
          <span className="chip-icon">🔗</span>
          <span className="truncate">{short(account)}</span>
        </span>
        <span className="chip is-balance">
          <span className="chip-icon">⟠</span>
          {account ? `${Number(balanceEth ?? 0).toFixed(4)} ETH` : "-"}
        </span>
      </div>
    </header>
  );
}
