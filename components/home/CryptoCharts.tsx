"use client";

import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type CryptoData = {
  time: string;
  BTC: number;
  ETH: number;
  LTC: number;
};

const generateData = (): CryptoData[] => {
  const times = [
    "10:50PM",
    "11:10PM",
    "12:00AM",
    "12:45AM",
    "1:35AM",
    "2:05AM",
    "3:00AM",
    "3:35AM",
    "4:25AM",
    "5:05AM",
    "5:50AM",
    "6:40AM",
    "7:15AM",
  ];
  let btc = 3000,
    eth = 2900,
    ltc = 2850;
  return times.map((time, i) => {
    btc += (Math.random() - 0.38) * 280 + (i > 7 ? 160 : 0);
    eth += (Math.random() - 0.42) * 260 + (i > 7 ? 140 : 0);
    ltc += (Math.random() - 0.4) * 240 + (i > 7 ? 150 : 0);
    return {
      time,
      BTC: Math.max(2200, Math.round(btc)),
      ETH: Math.max(2100, Math.round(eth)),
      LTC: Math.max(2000, Math.round(ltc)),
    };
  });
};

const data: CryptoData[] = generateData();

// Updated CustomTooltip to match the floating pill design
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="crypto-tooltip-container">
        {payload.map((entry: any) => (
          <div
            key={entry.dataKey}
            className="tooltip-pill"
            style={{ "--dot-color": entry.color } as React.CSSProperties}
          >
            <span className="tooltip-dot" />
            <span className="tooltip-val">${entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function CryptoChart() {
  const [activeLines, setActiveLines] = useState({
    BTC: true,
    ETH: true,
    LTC: true,
  });

  const toggleLine = (key: keyof typeof activeLines) =>
    setActiveLines((prev) => ({ ...prev, [key]: !prev[key] }));

  const lines = [
    { key: "BTC" as const, color: "#ff2d9b", label: "BTC" },
    { key: "ETH" as const, color: "#00e5ff", label: "ETH" },
    { key: "LTC" as const, color: "#f5c518", label: "LTC" },
  ];

  return (
    <div className="chart-wrapper">
      <div className="chart-area container">
        {" "}
        <div className="legend">
          {lines.map(({ key, color, label }) => (
            <button
              key={key}
              className={`legend-btn ${!activeLines[key] ? "inactive" : ""}`}
              onClick={() => toggleLine(key)}
              style={{ "--dot": color } as React.CSSProperties}
            >
              <span className="leg-dot" />
              <span className="leg-label">{label}</span>
            </button>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={520}>
          <LineChart
            data={data}
            margin={{ top: 40, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              {lines.map(({ key, color }) => (
                <>
                  {/* Glow */}
                  <filter
                    key={`glow-${key}`}
                    id={`glow-${key}`}
                    x="-20%"
                    y="-20%"
                    width="140%"
                    height="140%"
                  >
                    <feGaussianBlur stdDeviation="20" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  {/* Gradient */}
                  <linearGradient
                    id={`gradient-${key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                    key={`grad-${key}`}
                  >
                    <stop offset="0%" stopColor={color} stopOpacity={1} />
                    <stop offset="50%" stopColor={color} stopOpacity={0.7} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.2} />
                  </linearGradient>
                </>
              ))}
            </defs>

            <CartesianGrid
              fillOpacity={0.6}
              vertical={false}
              horizontal={false}
            />

            <XAxis
              dataKey="time"
              tick={{ fill: "#666", fontSize: 10, dy: 20, dx: 20 }}
              axisLine={false}
              tickLine={false}
              height={40}
            />

            <YAxis
              tick={{ fill: "#666", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              width={39}
              height={449}
              ticks={[
                6500, 6000, 5500, 5000, 4500, 4000, 3500, 3000, 2500, 2000,
              ]}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1.5 }}
              wrapperStyle={{ outline: "none" }}
            />

            {lines.map(
              ({ key, color }) =>
                activeLines[key] && (
                  <Line
                    key={key}
                    dataKey={key}
                    stroke={`url(#gradient-${key})`} // gradient applied
                    strokeWidth={3}
                    dot={false}
                    activeDot={{
                      r: 4,
                      fill: color,
                      stroke: "#fff",
                      strokeWidth: 2,
                    }}
                    filter={`url(#glow-${key})`}
                  />
                ),
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
