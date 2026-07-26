function Navbar() {
  return (
    <div
      style={{
        height: "70px",
        background: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 25px",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      {/* Left Side */}
      <div>
        <h2
          style={{
            margin: 0,
            color: "#222",
            fontWeight: "bold"
          }}
        >
          Smart Inventory Tracker
        </h2>

        <p
          style={{
            margin: 0,
            color: "gray",
            fontSize: "14px"
          }}
        >
          Staff Dashboard
        </p>
      </div>

      {/* Right Side */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px"
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          style={{
            width: "180px",
            padding: "8px",
            borderRadius: "5px",
            border: "1px solid gray"
          }}
        />

        <span style={{ fontSize: "22px" }}>🔔</span>

        <strong>Staff</strong>
      </div>
    </div>
  );
}

export default Navbar;