import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/supplier");
      setSuppliers(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Suppliers</h1>

        <Link to="/admin/suppliers/add">
          <button style={styles.addButton}>
            + Add Supplier
          </button>
        </Link>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Supplier Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Address</th>
            </tr>
          </thead>

          <tbody>
            {suppliers.length > 0 ? (
              suppliers.map((supplier) => (
                <tr key={supplier._id}>
                  <td style={styles.td}>{supplier.supplierName}</td>
                  <td style={styles.td}>{supplier.email}</td>
                  <td style={styles.td}>{supplier.phone}</td>
                  <td style={styles.td}>{supplier.address}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={styles.noData}>
                  No Suppliers Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  addButton: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  tableContainer: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#2563eb",
    color: "white",
    padding: "15px",
    textAlign: "center",
  },

  td: {
    padding: "15px",
    textAlign: "center",
    borderBottom: "1px solid #ddd",
  },

  noData: {
    textAlign: "center",
    padding: "20px",
    color: "#6b7280",
    fontWeight: "500",
  },
};

export default Suppliers;