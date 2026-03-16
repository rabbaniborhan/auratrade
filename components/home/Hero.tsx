import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="live-badge">
            <span className="dot"></span>
            LIVE MARKETS OPEN
            <span className="price">ETH/USD $4,543.10</span>
            <span className="green">+1.25%</span>
          </div>

          <h1 className="hero-title">
            SMART <br />
            <span className="gradient-text">CRYPTO</span> <br />
            TRADING
          </h1>

          <p className="hero-desc">
            Real-time data for smarter trading decisions.
          </p>

          <button className="hero-btn">START TRADING →</button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <Image
            src="/home/hero.png"
            alt="crypto"
            width={420}
            height={420}
            priority
          />
        </div>
      </div>
    </section>
  );
}
