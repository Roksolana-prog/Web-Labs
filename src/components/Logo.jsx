import React from "react";

const Logo = () => {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 17.5h17a1 1 0 0 0 1-1v-2.5a3 3 0 0 0-2.2-2.9l-5.3-1.6-2.5-3a2 2 0 0 0-1.5-.7H8a2 2 0 0 0-2 2v2.2L3 13.5v3a1 1 0 0 0 .5 1z" />
        <path d="M4 14.5c4 0 7-2 10-2" />
      </svg>
      <span style={{ fontWeight: "800", letterSpacing: "0.5px" }}>
        KICK<span style={{ color: "#ef4444" }}>ZONE</span>
      </span>
    </div>
  );
};

export default Logo;
