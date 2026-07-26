import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">

      <div className="landing-card">

        <h1>Smart Inventory Tracker</h1>

        <p>
          Inventory Management System using MERN Stack
        </p>

        <button
          className="admin-btn"
          onClick={() => navigate("/admin/login")}
        >
          Admin Login
        </button>

        <button
          className="supplier-btn"
          onClick={() => navigate("/staff/login")}
        >
          Staff Login
        </button>

      </div>

    </div>
  );
}

export default LandingPage;