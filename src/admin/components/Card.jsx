function Card({ title, value, color }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "10px",
        padding: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderLeft: `5px solid ${color}`,
        minWidth: "220px",
      }}
    >
      <h4
        style={{
          margin: 0,
          color: "#6b7280",
          fontSize: "15px",
        }}
      >
        {title}
      </h4>

      <h2
        style={{
          marginTop: "12px",
          color: "#111827",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default Card;