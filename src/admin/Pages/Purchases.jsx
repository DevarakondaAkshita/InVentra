import { useState, useEffect } from "react";
import axios from "axios";

const styles = {
  container: {
    maxWidth: "900px",
    margin: "20px auto",
    padding: "0 20px",
    fontFamily: "Arial, sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "400px",
    margin: "0 auto 40px auto",
    padding: "20px",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    backgroundColor: "#f9f9f9"
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    width: "100%",
    boxSizing: "border-box"
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  th: {
    borderBottom: "2px solid #ddd",
    padding: "12px",
    textAlign: "left",
    backgroundColor: "#f1f1f1",
    fontWeight: "bold"
  },
  td: {
    borderBottom: "1px solid #ddd",
    padding: "12px",
    textAlign: "left"
  },
  totalSummary: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#e9ecef",
    borderRadius: "6px",
    textAlign: "right",
    fontSize: "18px",
    fontWeight: "bold"
  }
};

export default function PurchaseForm() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [purchases, setPurchases] = useState([]);

  const [purchase, setPurchase] = useState({
    productId: "",
    supplierId: "",
    quantity: "",
    purchasePrice: "",
    purchaseDate: "",
  });

  useEffect(() => {
    fetchProducts();
    fetchSuppliers();
    fetchPurchases();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/product");
      setProducts(response.data.data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/supplier");
      setSuppliers(response.data.data || []);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    }
  };

  const fetchPurchases = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/purchase");
      setPurchases(response.data.data || []);
    } catch (error) {
      console.error("Error fetching purchases:", error);
    }
  };

  const handleChange = (e) => {
    setPurchase({
      ...purchase,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/purchase", purchase);
      alert("Purchase Added Successfully");

      setPurchase({
        productId: "",
        supplierId: "",
        quantity: "",
        purchasePrice: "",
        purchaseDate: "",
      });

      fetchPurchases();
    } catch (error) {
      console.error("Error adding purchase:", error);
      alert("Error adding purchase");
    }
  };

  // Calculates the sum total of all purchase orders recorded (Quantity * Price)
  const totalExpenses = purchases.reduce((sum, item) => {
    const qty = Number(item.quantity) || 0;
    const price = Number(item.purchasePrice) || 0;
    return sum + (qty * price);
  }, 0);

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center" }}>Manage Purchases</h2>
      
      {/* 1. Purchase Logging Input Form */}
      <form onSubmit={handleSubmit} style={styles.form}>
        <div>
          <label>Product</label>
          <select
            name="productId"
            value={purchase.productId}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Product</option>
            {products.map((product) => (
              <option key={product._id} value={product._id}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Supplier</label>
          <select
            name="supplierId"
            value={purchase.supplierId}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Supplier</option>
            {suppliers.map((supplier) => (
              <option key={supplier._id} value={supplier._id}>
                {supplier.supplierName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={purchase.quantity}
            onChange={handleChange}
            style={styles.input}
            min="1"
            required
          />
        </div>

        <div>
          <label>Purchase Price</label>
          <input
            type="number"
            name="purchasePrice"
            value={purchase.purchasePrice}
            onChange={handleChange}
            style={styles.input}
            min="0"
            step="0.01"
            required
          />
        </div>

        <div>
          <label>Purchase Date</label>
          <input
            type="date"
            name="purchaseDate"
            value={purchase.purchaseDate}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>

        <button type="submit" style={styles.button}>
          Add Purchase
        </button>
      </form>

      {/* 2. Purchase Records Table Data Layout */}
      <h3>Purchase History</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Product</th>
            <th style={styles.th}>Supplier</th>
            <th style={styles.th}>Quantity</th>
            <th style={styles.th}>Unit Price</th>
            <th style={styles.th}>Total Cost</th>
          </tr>
        </thead>
        <tbody>
          {purchases.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ ...styles.td, textAlign: "center" }}>
                No purchase records found.
              </td>
            </tr>
          ) : (
            purchases.map((item) => {
              const itemQty = Number(item.quantity) || 0;
              const itemPrice = Number(item.purchasePrice) || 0;
              
              return (
                <tr key={item._id}>
                  <td style={styles.td}>
                    {item.purchaseDate ? new Date(item.purchaseDate).toLocaleDateString() : "N/A"}
                  </td>
                  <td style={styles.td}>
                    {item.productId?.name || "Unknown Product"}
                  </td>
                  <td style={styles.td}>
                    {item.supplierId?.supplierName || "Unknown Supplier"}
                  </td>
                  <td style={styles.td}>{itemQty}</td>
                  <td style={styles.td}>${itemPrice.toFixed(2)}</td>
                  <td style={styles.td}>${(itemQty * itemPrice).toFixed(2)}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {/* 3. Total Expense Accumulator Calculation Box */}
      <div style={styles.totalSummary}>
        Total Cumulative Expenses: ${totalExpenses.toFixed(2)}
      </div>
    </div>
  );
}