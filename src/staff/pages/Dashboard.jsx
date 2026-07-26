import { useState, useEffect } from "react";
import axios from "axios";

import SupplierLayout from "../layouts/SupplierLayout";
import DashboardCard from "../components/dashboards/DashboardCard";

export default function Dashboard() {
  const [metrics, setMetrics] =useState({
    totalProducts: 0,
    lowStockCount: 0,
    todaySales: 0,
    recentTransactions: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/staff/dashboard"
      );

      if (response.data.success) {
        setMetrics(response.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <SupplierLayout>
      <h1 style={styles.heading}>Dashboard</h1>

      <div style={styles.cardContainer}>
        <DashboardCard
          title="Products"
          value={metrics.totalProducts}
          color="#2563eb"
        />

        <DashboardCard
          title="Low Stock"
          value={metrics.lowStockCount}
          color="#16a34a"
        />

        <DashboardCard
          title="Today's Bills"
          value={metrics.recentTransactions.length}
          color="#f59e0b"
        />
      </div>

      <div style={styles.tableContainer}>
        <h2 style={styles.subHeading}>Recent Bills</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Bill No</th>
              <th style={styles.th}>Customer</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Date</th>
            </tr>
          </thead>

          <tbody>
            {metrics.recentTransactions.length === 0 ? (
              <tr>
                <td colSpan="4" style={styles.noData}>
                  No Bills Available
                </td>
              </tr>
            ) : (
              metrics.recentTransactions.map((bill) => (
                <tr key={bill.billNo}>
                  <td style={styles.td}>{bill.billNo}</td>
                  <td style={styles.td}>{bill.customer}</td>
                  <td style={styles.td}>₹{bill.amount}</td>
                  <td style={styles.td}>{bill.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </SupplierLayout>
  );
}

const styles = {
  heading: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "30px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(220px,1fr))",
    gap: "25px",
    marginBottom: "35px",
  },

  tableContainer: {
    background: "#fff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  },

  subHeading: {
    marginBottom: "20px",
    color: "#1e293b",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#2563eb",
    color: "#fff",
    padding: "15px",
    textAlign: "center",
  },

  td: {
    padding: "15px",
    borderBottom: "1px solid #e5e7eb",
    textAlign: "center",
  },

  noData: {
    padding: "20px",
    textAlign: "center",
    color: "#64748b",
  },
};