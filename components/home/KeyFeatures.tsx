import Image from "next/image";

export default function KeyFeatures() {
  return (
    <section className=" container">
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
            KEY
          </span>
          <span style={{ color: "var(--text-secondary)" }}>FEATURES</span>
        </h2>
      </div>

      <div className="features-grid">
        {" "}
        <div className="feature-card feature-card1">
          <div className="feature-icon-wrapper">
            <Image
              src="/home/realtime.png"
              alt="realtime photo"
              width={120} // Set desired width
              height={120} // Set desired height
            />
          </div>

          <div className="feature-content">
            <h4>
              Real Time <br />
              <span>market Date</span>
            </h4>
            <p>
              Track live prices, trends, and market movements to make faster
              trading.
            </p>
          </div>
        </div>
        <div className="feature-card feature-card2">
          <div className="feature-icon-wrapper">
            <Image
              src="/home/icon1.png"
              alt="security"
              width={60} // Set desired width
              height={60} // Set desired height
            />
          </div>

          <div className="feature-content">
            <h4>
              Advanced
              <br />
              <span>Security </span>
            </h4>
            <p>
              Your assets stay protected with multi-layer security and encrypted
              transactions.
            </p>
          </div>
        </div>
        <div className="feature-card feature-card3">
          <div className="feature-content">
            <h4>
              Fast Trade
              <br />
              <span>Execution</span>
            </h4>
            <p>
              Execute trades instantly with a high performance trading engine.
            </p>
          </div>
          <div className="feature-icon-wrapper">
            <Image
              src="/home/icon2.png"
              alt="realtime photo"
              width={120} // Set desired width
              height={120} // Set desired height
            />
          </div>
        </div>
        <div className="feature-card feature-card4">
          <div className="feature-content">
            <h4>
              Smart
              <br />
              <span>Trading Tools</span>
            </h4>
            <p>
              Use advanced charts and analytics to plan and manage your trades
              confidently.
            </p>
          </div>
          <div className="feature-icon-wrapper">
            <Image
              src="/home/crypto.png"
              alt="crypto photo"
              width={120} // Set desired width
              height={120} // Set desired height
            />
          </div>
        </div>
      </div>
      <div
        style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}
      >
        <button className="get-started-btn">
          GET STARTED
          <Image
            src="/home/arrow.svg"
            height={12}
            width={12}
            priority
            alt="arrow"
            className="arrow-circle"
          />
        </button>
      </div>
    </section>
  );
}
