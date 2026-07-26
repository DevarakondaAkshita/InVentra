import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      localStorage.removeItem("admin");
      navigate("/");
    }
  }

  const menuStyle = (path) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 15px",
    marginBottom: "10px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "white",
    fontSize: "17px",
    backgroundColor:
      location.pathname === path ? "#2563eb" : "transparent",
  });

  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: "#1e293b",
        color: "white",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            padding: "25px",
            textAlign: "center",
            borderBottom: "1px solid #475569",
          }}
        >
          <h2 style={{ margin: 0 }}>📦 Inventory Admin</h2>

          <p
            style={{
              marginTop: "8px",
              color: "#cbd5e1",
            }}
          >
            Admin Panel
          </p>
        </div>

        <div style={{ padding: "20px" }}>
          <Link
            to="/admin/dashboard"
            style={menuStyle("/admin/dashboard")}
          >
            🏠 Dashboard
          </Link>

          <Link
            to="/admin/products"
            style={menuStyle("/admin/products")}
          >
            📦 Products
          </Link>

          <Link
            to="/admin/suppliers"
            style={menuStyle("/admin/suppliers")}
          >
            🚚 Suppliers
          </Link>

          <Link
            to="/admin/purchases"
            style={menuStyle("/admin/purchases")}
          >
            🛒 Purchases
          </Link>

          <Link
            to="/admin/inventoryhistory"
            style={menuStyle("/admin/inventoryhistory")}
          >
            📋 Inventory History
          </Link>

          <Link
          to="/admin/staff"
          style={menuStyle("/admin/staff")}
            >
            👨‍💼 Staff
            </Link>
        </div>
      </div>

      <div style={{ padding: "20px" }}>
        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;