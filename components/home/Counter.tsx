"use client";
import CountUp from "react-countup";

export default function Counter() {
  return (
    <section className="container">
      <div className="counter-container">
        <div>
          <span className="counter-text">
            $
            <CountUp end={5.4} duration={3} decimals={1} />
            B+
          </span>
          <p className="counter-description">Daily Volume</p>
        </div>
        <div>
          <span className="counter-text">
            <CountUp start={0} end={2.1} duration={3} decimals={1} />
            M+
          </span>
          <p className="counter-description">Daily Volume</p>
        </div>
        <div>
          <span className="counter-text">
            {" "}
            <CountUp start={0} end={600} duration={3} />+
          </span>
          <p className="counter-description">Platforms Assets</p>
        </div>
        <div>
          <span className="counter-text">
            {" "}
            <CountUp start={0} end={230} duration={3} />+
          </span>
          <p className="counter-description">Country Covers</p>
        </div>
      </div>
    </section>
  );
}
