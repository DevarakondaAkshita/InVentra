import { useState, useEffect } from "react";
import axios from "axios";
import Card from "../components/Card";

function Dashboard() {
  const [metrics, setMetrics] = useState({
    totalProducts: 0,
    totalSuppliers: 0,
    totalPurchases: 0,
    totalSales: 0,
    lowStockProducts: 0,
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:5000/api/dashboard");
        if (response.data.success) {
          setMetrics(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching admin metrics layout updates:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div style={{ padding: "25px", textAlign: "center" }}>Loading Admin Dashboard...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Admin Dashboard</h1>

      {/* Dashboard Metrics Container */}
      <div style={styles.cardContainer}>
        <Card
          title="Total Products"
          value={metrics.totalProducts.toString()}
          color="#2563eb"
        />

        <Card
          title="Suppliers"
          value={metrics.totalSuppliers.toString()}
          color="#16a34a"
        />

        <Card
          title="Purchases"
          value={metrics.totalPurchases.toString()}
          color="#f59e0b"
        />


        {/* Bonus warning card for low-stock edge alerts */}
        {metrics.lowStockProducts > 0 && (
          <Card
            title="Low Stock Items"
            value={metrics.lowStockProducts.toString()}
            color="#7c3aed"
          />
        )}
      </div>

      {/* Live Recent Activity Stream Table */}
      <div style={styles.tableContainer}>
        <h2 style={styles.subHeading}>Recent Inventory Activity</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>Action</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Date</th>
            </tr>
          </thead>

          <tbody>
            {metrics.recentActivity.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ ...styles.td, color: "#6b7280" }}>
                  No recent activities discovered.
                </td>
              </tr>
            ) : (
              metrics.recentActivity.map((activity, index) => (
                <tr key={index}>
                  <td style={styles.td}><strong>{activity.product}</strong></td>
                  <td style={styles.td}>
                    <span 
                      style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "bold",
                        backgroundColor: activity.action === "Purchased" ? "#dbeafe" : "#f3e8ff",
                        color: activity.action === "Purchased" ? "#1e40af" : "#6b21a8"
                      }}
                    >
                      {activity.action}
                    </span>
                  </td>
                  <td 
                    style={{ 
                      ...styles.td, 
                      fontWeight: "bold",
                      color: activity.quantity.startsWith("+") ? "#166534" : "#991b1b"
                    }}
                  >
                    {activity.quantity}
                  </td>
                  <td style={styles.td}>{activity.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "25px", fontFamily: "Arial, sans-serif" },
  heading: { marginBottom: "30px", color: "#1f2937", fontSize: "34px" },
  cardContainer: { display: "flex", gap: "20px", flexWrap: "wrap", marginBottom: "40px" },
  tableContainer: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", overflowX: "auto" },
  subHeading: { marginBottom: "20px", color: "#1f2937" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { background: "#2563eb", color: "#fff", padding: "14px", textAlign: "center" },
  td: { padding: "14px", textAlign: "center", borderBottom: "1px solid #ddd" },
};

export default Dashboard;
