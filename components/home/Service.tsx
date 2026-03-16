import Image from "next/image";

export default function Service() {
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
      <div className="service-container">
        <div className="service-card">
          {" "}
          <Image
            src="/home/forex.svg"
            alt="forex"
            width={60}
            height={60}
            priority
          />
          <h5>Forex</h5>
        </div>
        <div className="service-card">
          {" "}
          <Image
            src="/home/indices.svg"
            alt="indices"
            width={60}
            height={60}
            priority
          />
          <h5>Indices</h5>
        </div>
        <div className="service-card">
          <Image
            src="/home/cfd.svg"
            alt="cfd"
            width={60}
            height={60}
            priority
          />
          <h5>CFD </h5>
        </div>
        <div className="service-card">
          <Image
            src="/home/commodities.svg"
            alt="commodities"
            width={60}
            height={60}
            priority
          />
          <h5>Commodities</h5>
        </div>
        <div className="service-card">
          <Image
            src="/home/crypto.svg"
            alt="crypto"
            width={60}
            height={60}
            priority
          />
          <h5>Crypto</h5>
        </div>
      </div>
    </section>
  );
}
