import React from "react";

function DashboardCard({ title, value, color }) {
  return (
    <div
      style={{
        width: "220px",
        height: "130px",
        backgroundColor: "white",
        borderRadius: "10px",
        borderLeft: `6px solid ${color}`,
        boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        cursor: "pointer",
        transition: "transform 0.2s",
      }}
    >
      <h3
        style={{
          margin: "0",
          color: "#64748b",
          fontWeight: "600",
          fontSize: "16px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          marginTop: "14px",
          marginBottom: "0",
          fontSize: "38px",
          color: color,
          fontWeight: "bold",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default DashboardCard;