import { useLocation, useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const location = useLocation();

  const bill = location.state;

  if (!bill) {
    return (
      <div style={styles.empty}>
        <h2>No Bill Found</h2>

        <button
          style={styles.button}
          onClick={() => navigate("/new-bill")}
        >
          Back to New Bill
        </button>
      </div>
    );
  }

  const { customerName, items, total, billDate } = bill;

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Cart Summary
        </h1>

        <div style={styles.info}>
          <p><strong>Customer :</strong> {customerName}</p>
          <p><strong>Date :</strong> {billDate}</p>
        </div>

        <table style={styles.table}>

          <thead>

            <tr>

              <th style={styles.th}>Product</th>

              <th style={styles.th}>Price</th>

              <th style={styles.th}>Quantity</th>

              <th style={styles.th}>Total</th>

            </tr>

          </thead>

          <tbody>

            {items.map((item) => (

              <tr key={item.id}>

                <td style={styles.td}>
                  {item.name}
                </td>

                <td style={styles.td}>
                  ₹{item.price}
                </td>

                <td style={styles.td}>
                  {item.quantity}
                </td>

                <td style={styles.td}>
                  ₹{Number(item.price) * Number(item.quantity)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <h2 style={styles.total}>
          Grand Total : ₹{total}
        </h2>

        <div style={styles.buttons}>

          <button
            style={styles.backButton}
            onClick={() => navigate("/new-bill")}
          >
            Back
          </button>

          <button
            style={styles.nextButton}
            onClick={() =>
              navigate("/qr-payment", {
                state: bill,
              })
            }
          >
            Proceed to QR Payment
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "#f3f4f6",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
  },

  card: {
    width: "900px",
    background: "#fff",
    borderRadius: "12px",
    padding: "30px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
  },

  heading: {
    textAlign: "center",
    color: "#2563eb",
    marginBottom: "25px",
  },

  info: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "25px",
    fontSize: "17px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#2563eb",
    color: "white",
    padding: "12px",
  },

  td: {
    padding: "12px",
    textAlign: "center",
    borderBottom: "1px solid #ddd",
  },

  total: {
    textAlign: "right",
    marginTop: "25px",
    color: "#16a34a",
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px",
  },

  backButton: {
    background: "#6b7280",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },

  nextButton: {
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "12px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },

  button: {
    padding: "12px 25px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "20px",
  },

  empty: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

};

export default Cart;