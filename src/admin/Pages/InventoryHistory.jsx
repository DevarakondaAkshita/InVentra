import { useState, useEffect } from "react";
import axios from "axios";

export default function InventoryHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState("");

  useEffect(() => {
    fetchCombinedHistory();
  }, []);

  const fetchCombinedHistory = async () => {
    try {
      setLoading(true);
      setDebugInfo("");
      
      console.log("Fetching inventory history data...");

      // 1. Fire requests inside individual try/catch blocks so one failing doesn't break both
      let purchasesData = [];
      let salesData = [];

      try {
        const purchasesRes = await axios.get("http://localhost:5000/api/purchase");
        console.log("Raw Purchases Response:", purchasesRes.data);
        // Fallback check: handle both response.data.data AND response.data directly
        purchasesData = purchasesRes.data.data || (Array.isArray(purchasesRes.data) ? purchasesRes.data : []);
      } catch (err) {
        console.error("Failed to fetch purchases from /api/purchase:", err.message);
      }

      try {
        // NOTE: Double-check if your backend route is plural (/api/sales) or singular (/api/sale)
        const salesRes = await axios.get("http://localhost:5000/api/sales"); 
        console.log("Raw Sales Response:", salesRes.data);
        // Fallback check
        salesData = salesRes.data.data || (Array.isArray(salesRes.data) ? salesRes.data : []);
      } catch (err) {
        console.error("Failed to fetch sales from /api/sales. Try changing to /api/sale if needed. Error:", err.message);
      }

      // 2. Transform purchases into standard rows
      const formattedPurchases = purchasesData.map((p) => ({
        id: p._id || Math.random().toString(),
        productName: p.productId?.name || "Unknown Product",
        action: "Purchase",
        quantity: `+${p.quantity || 0}`,
        details: p.supplierId?.supplierName || "Supplier",
        date: p.purchaseDate ? new Date(p.purchaseDate).toLocaleDateString() : "N/A",
        rawDate: p.purchaseDate ? new Date(p.purchaseDate) : new Date(0),
        status: "Completed",
      }));

      // 3. Transform sales into standard rows
      const formattedSales = salesData.map((s) => ({
        id: s._id || Math.random().toString(),
        productName: s.productId?.name || "Unknown Product",
        action: "Sale",
        quantity: `-${s.quantity || 0}`,
        details: s.paymentMethod || "Customer Sale",
        date: s.saleDate ? new Date(s.saleDate).toLocaleDateString() : "N/A",
        rawDate: s.saleDate ? new Date(s.saleDate) : new Date(0),
        status: s.status || "Completed",
      }));

      // 4. Combine both lists and sort by date descending
      const combined = [...formattedPurchases, ...formattedSales].sort(
        (a, b) => b.rawDate - a.rawDate
      );

      console.log("Combined formatted history items count:", combined.length);
      setHistory(combined);
      
      if (combined.length === 0) {
        setDebugInfo(`Found 0 items. Purchases fetched: ${purchasesData.length}, Sales fetched: ${salesData.length}`);
      }

    } catch (error) {
      console.error("General error combining history data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: "25px", textAlign: "center" }}>Loading History...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Inventory History</h1>

      {/* Debug notice window showing item counts if table is empty */}
      {debugInfo && (
        <div style={{ background: "#fee2e2", color: "#991b1b", padding: "10px", borderRadius: "6px", marginBottom: "15px" }}>
          <strong>Debug Sync Info:</strong> {debugInfo} (Check browser console for details)
        </div>
      )}

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>Activity</th>
              <th style={styles.th}>Qty</th>
              <th style={styles.th}>Details</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>

          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ ...styles.td, textAlign: "center", color: "#6b7280" }}>
                  No transaction history available.
                </td>
              </tr>
            ) : (
              history.map((item) => (
                <tr key={item.id}>
                  <td style={styles.td}>{item.date}</td>
                  <td style={styles.td}><strong>{item.productName}</strong></td>
                  <td style={styles.td}>
                    <span style={item.action === "Purchase" ? styles.actionPurchase : styles.actionSale}>
                      {item.action}
                    </span>
                  </td>
                  <td
                    style={{
                      ...styles.td,
                      color: item.quantity.startsWith("+") ? "#166534" : "#991b1b",
                      fontWeight: "bold",
                    }}
                  >
                    {item.quantity}
                  </td>
                  <td style={styles.td}>{item.details}</td>
                  <td style={styles.td}>
                    <span style={item.status === "Completed" ? styles.statusCompleted : styles.statusPending}>
                      {item.status}
                    </span>
                  </td>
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
  heading: { marginBottom: "25px", color: "#1f2937" },
  card: { background: "#fff", padding: "20px", borderRadius: "10px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", overflowX: "auto" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { background: "#2563eb", color: "#fff", padding: "15px", textAlign: "center", fontWeight: "bold" },
  td: { padding: "15px", textAlign: "center", borderBottom: "1px solid #ddd" },
  actionPurchase: { background: "#dbeafe", color: "#1e40af", padding: "4px 8px", borderRadius: "6px", fontSize: "14px", fontWeight: "bold" },
  actionSale: { background: "#f3e8ff", color: "#6b21a8", padding: "4px 8px", borderRadius: "6px", fontSize: "14px", fontWeight: "bold" },
  statusCompleted: { background: "#dcfce7", color: "#166534", padding: "6px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold" },
  statusPending: { background: "#fef3c7", color: "#92400e", padding: "6px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold" },
};