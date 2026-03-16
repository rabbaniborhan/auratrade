"use client";

import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import Link from "next/link";

export default function MainNavbar() {
  const { toggleTheme } = useTheme();

  return (
    <nav
      className="container"
      style={{
        position: "fixed",
        top: "24px",
        left: 0,
        right: 0,
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div>
        <Image
          src="/home/logo.png"
          alt="NITAJ"
          width={41}
          height={43}
          style={{ marginTop: "2px" }}
          priority
        />
      </div>

      {/* Navigation */}
      <div className="nav-container">
        <Link href="#" className="nav-item">
          Markets
        </Link>
        <Link href="#" className="nav-item">
          About
        </Link>
        <Link href="#" className="nav-item">
          Knowledge Center
        </Link>
        <Link href="#" className="nav-item">
          Download Apps
        </Link>
        <Link href="#" className="nav-item">
          Help
        </Link>
      </div>

      {/* Right Section */}
      <div
        style={{
          width: "190px",
          height: "47px",
          display: "flex",
          gap: "12px",
          alignItems: "center",
        }}
      >
        <Image alt="USA" width={20} height={20} src="/home/usa.svg" />

        {/* Theme Toggle */}
        <button
          className="toggle-button"
          onClick={toggleTheme}
          style={{ cursor: "pointer", border: "none" }}
        >
          <Image
            alt="Toggle Theme"
            width={16}
            height={16}
            src="/home/toggle.svg"
          />
        </button>

        {/* Sign In */}
        <button className="sign-button">Sign In</button>
      </div>
    </nav>
  );
}
