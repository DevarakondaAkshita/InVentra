import { useLocation, useNavigate } from "react-router-dom";

function Invoice() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    customerName,
    items,
    total,
    billDate,
  } = location.state || {};

  const printInvoice = () => {
    window.print();

    setTimeout(() => {
      navigate("/dashboard");
    }, 10000);
  };

  if (!items) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "80px" }}>
        No Invoice Found
      </h2>
    );
  }

  return (
    <div style={styles.container}>

      <div style={styles.invoice}>

        <h1 style={styles.title}>
          Smart Inventory Tracker
        </h1>

        <h2>Invoice</h2>

        <hr />

        <p>
          <strong>Customer :</strong> {customerName}
        </p>

        <p>
          <strong>Date :</strong> {billDate}
        </p>

        <table style={styles.table}>

          <thead>

            <tr>

              <th style={styles.th}>Product</th>

              <th style={styles.th}>Price</th>

              <th style={styles.th}>Qty</th>

              <th style={styles.th}>Total</th>

            </tr>

          </thead>

          <tbody>

            {items.map((item) => (

              <tr key={item.id}>

                <td style={styles.td}>{item.name}</td>

                <td style={styles.td}>₹{item.price}</td>

                <td style={styles.td}>{item.quantity}</td>

                <td style={styles.td}>
                  ₹{Number(item.price) * Number(item.quantity)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <h2
          style={{
            textAlign: "right",
            marginTop: "20px",
          }}
        >
          Grand Total : ₹{total}
        </h2>

        <button
          onClick={printInvoice}
          style={styles.button}
        >
          Print Invoice
        </button>

      </div>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    padding: "40px",
    background: "#f4f4f4",
    minHeight: "100vh",
  },

  invoice: {
    width: "800px",
    background: "#fff",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
  },

  title: {
    textAlign: "center",
    color: "#2563eb",
    marginBottom: "10px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },

  th: {
    background: "#2563eb",
    color: "#fff",
    padding: "12px",
  },

  td: {
    border: "1px solid #ddd",
    padding: "12px",
    textAlign: "center",
  },

  button: {
    width: "100%",
    marginTop: "30px",
    padding: "14px",
    background: "#16a34a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "17px",
    fontWeight: "bold",
  },

};

export default Invoice;