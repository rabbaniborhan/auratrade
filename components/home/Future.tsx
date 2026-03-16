import Image from "next/image";

export default function Future() {
  return (
    <section className="container ">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "120px",
          marginBottom: "30px",
        }}
      >
        <div>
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
              The Future of
            </span>
            <span style={{ color: "var(--text-secondary)" }}>
              Smart Trading
            </span>
          </h2>
        </div>
        <div style={{ width: "350px", height: "90" }}>
          <p
            style={{
              width: "100%",
              height: "100%",
              fontFamily: "Gilroy-Regular, sans-serif",
              fontWeight: 400,
              fontStyle: "normal", // corrected
              fontSize: "24px",
              lineHeight: "148%",
              letterSpacing: "0%",
              color: "var(--text-secondary)", // sets text to white
            }}
          >
            Trade digital assets confidently with real-time insights, powerful
            tools, and a secure platform.
          </p>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "72px",
          border: "1px solid",
          borderImage:
            "linear-gradient(90deg,#1F1F1F 0%,#4F4F4F 50%,#1F1F1F 100%) 1",
        }}
      >
        {/* ITEM */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: "12px",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(129.54deg,#333333 2.89%,#101010 100%)",
              width: "24px",
              height: "24px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
            }}
          >
            <Image src="/home/right.svg" alt="right" width={14} height={14} />
          </span>
          <span>Real-time market data</span>
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "100%", background: "#3a3a3a" }} />

        {/* ITEM */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: "12px",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(129.54deg,#333333 2.89%,#101010 100%)",
              width: "24px",
              height: "24px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
            }}
          >
            <Image src="/home/right.svg" alt="right" width={14} height={14} />
          </span>
          <span>Secure and fast transactions</span>
        </div>

        <div style={{ width: "1px", height: "100%", background: "#3a3a3a" }} />

        {/* ITEM */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: "12px",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(129.54deg,#333333 2.89%,#101010 100%)",
              width: "24px",
              height: "24px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
            }}
          >
            <Image src="/home/right.svg" alt="right" width={14} height={14} />
          </span>
          <span>Advanced trading tools</span>
        </div>

        <div style={{ width: "1px", height: "100%", background: "#3a3a3a" }} />

        {/* LAST ITEM */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            padding: "0 20px",
            gap: "12px",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(129.54deg,#333333 2.89%,#101010 100%)",
              width: "24px",
              height: "24px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "4px",
            }}
          >
            <Image src="/home/right.svg" alt="right" width={14} height={14} />
          </span>
          <span>24/7 trading access</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginTop: "30px",
        }}
      >
        <Image
          src="/home/first.jpg"
          alt="laptop"
          width={590}
          height={560}
          style={{ borderRadius: "20px" }}
        />
        <Image
          src="/home/second.jpg"
          alt="laptop"
          width={590}
          height={560}
          style={{ borderRadius: "20px" }}
        />
      </div>
    </section>
  );
}
