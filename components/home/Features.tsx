import Image from "next/image";

export default function Features() {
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
            Powerful Crypto
          </span>
          <span style={{ color: "var(--text-secondary)" }}>
            Trading Services
          </span>
        </h2>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          marginTop: "60px",
        }}
      >
        <div className="features-card">
          <div className="features-card-inner">
            <h5>Spot Trading</h5>
            <p>
              Buy and sell cryptocurrencies instantly with real-time market
              prices and a seamless trading experience.
            </p>
            <button className="btn"> Get started</button>
          </div>
          <div className="features-image-container">
            <Image
              src="/home/features1.png"
              alt="feature1 image"
              width={548}
              height={370}
              style={{
                borderTopLeftRadius: "8px",
                borderBottomRightRadius: "12px",
              }}
            />
          </div>
        </div>
        <div className="features-card">
          <div className="features-card-inner">
            <h5>Spot Trading</h5>
            <p>
              Buy and sell cryptocurrencies instantly with real-time market
              prices and a seamless trading experience.
            </p>
            <button className="btn"> Get started</button>
          </div>
          <div className="features-image-container">
            <Image
              src="/home/features2.png"
              alt="feature1 image"
              width={548}
              height={370}
              style={{
                borderTopLeftRadius: "8px",
                borderBottomRightRadius: "12px",
              }}
            />
          </div>
        </div>
        <div className="features-card">
          <div className="features-card-inner">
            <h5>Spot Trading</h5>
            <p>
              Buy and sell cryptocurrencies instantly with real-time market
              prices and a seamless trading experience.
            </p>
            <button className="btn"> Get started</button>
          </div>
          <div className="features-image-container">
            <Image
              src="/home/features3.png"
              alt="feature1 image"
              width={548}
              height={370}
              style={{
                borderTopLeftRadius: "8px",
                borderBottomRightRadius: "12px",
              }}
            />
          </div>
        </div>
        <div className="features-card">
          <div className="features-card-inner">
            <h5>Spot Trading</h5>
            <p>
              Buy and sell cryptocurrencies instantly with real-time market
              prices and a seamless trading experience.
            </p>
            <button className="btn" style={{ marginBottom: "24px" }}>
              {" "}
              Get started
            </button>
          </div>
          <div className="features-image-container">
            <Image
              src="/home/features4.png"
              alt="feature1 image"
              width={548}
              height={370}
              style={{
                borderTopLeftRadius: "8px",
                borderBottomRightRadius: "12px",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
