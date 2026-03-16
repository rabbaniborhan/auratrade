import CryptoChart from "./CryptoCharts";

export default function Dashboard() {
  return (
    <section className="container">
      <div style={{ marginTop: "120px" }}>
        <h2
          style={{
            fontFamily: "Geist Mono, monospace",
            fontWeight: 700,
            fontSize: "56px",
            lineHeight: "104%",
            letterSpacing: "-0.04em",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          <span className="d-block" style={{ color: "var(--text-primary)" }}>
            Trading
          </span>
          <span style={{ color: "var(--text-secondary)" }}> Assets</span>
        </h2>
      </div>
      <div className="tab-container">
        <button className="tab-button">Forex</button>
        <button className="tab-button">Indices</button>
        <button className="tab-button">Commodities</button>
        <button className="tab-button">CFD</button>
        <button className="tab-button">Crypto</button>
      </div>
      <CryptoChart />
    </section>
  );
}
