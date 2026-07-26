import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import axios from "axios";

function QRPayment() {
  const location = useLocation();
  const navigate = useNavigate();

  const bill = location.state;

  if (!bill) {
    return (
      <div style={styles.empty}>
        <h2>No Bill Found</h2>

        <button
          style={styles.button}
          onClick={() => navigate("/new-bill")}
        >
          Back
        </button>
      </div>
    );
  }

  const upiId = "inventory@ybl";

  const qrValue = `upi://pay?pa=${upiId}&pn=SmartInventory&am=${bill.total}&cu=INR`;

  const handlePayment = async () => {
  try {

    for (const item of bill.items) {

      // Find product using product name
      const productRes = await axios.get(
        "http://localhost:5000/api/product"
      );

      const product = productRes.data.data.find(
        (p) => p.name === item.name
      );

      if (!product) {
        alert(`${item.name} not found in inventory`);
        return;
      }

      await axios.post("http://localhost:5000/api/sale", {
        productId: product._id,
        quantity: Number(item.quantity),
        sellingPrice: Number(item.price),
        paymentMethod: "UPI",

        // Replace with logged-in staff id later
        staffId: "687dd9c3f5b61f4b2e123456"
      });

    }

    alert("Payment Successful!");

    navigate("/invoice", {
      state: bill,
    });

  } catch (error) {
    console.log(error);

    alert(
      error.response?.data?.message ||
      "Payment Failed"
    );
  }
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.heading}>
          QR Payment
        </h1>

        <h2>Total Amount</h2>

        <h1 style={styles.amount}>
          ₹{bill.total}
        </h1>

        <div style={styles.qrBox}>
          <QRCode
            value={qrValue}
            size={220}
          />
        </div>

        <p style={styles.upi}>
          UPI ID
        </p>

        <strong>{upiId}</strong>

        <p style={styles.note}>
          Scan using any UPI App
        </p>

        <button
          style={styles.payButton}
          onClick={handlePayment}
        >
          Payment Completed
        </button>

      </div>
    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6",
  },

  card: {
    width: "420px",
    background: "white",
    padding: "35px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  heading: {
    color: "#2563eb",
    marginBottom: "20px",
  },

  amount: {
    color: "#16a34a",
    marginBottom: "20px",
  },

  qrBox: {
    background: "white",
    padding: "20px",
    display: "inline-block",
    margin: "20px 0",
  },

  upi: {
    marginTop: "15px",
    color: "#555",
  },

  note: {
    marginTop: "15px",
    color: "#777",
  },

  payButton: {
    marginTop: "25px",
    width: "100%",
    padding: "14px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "17px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  button: {
    padding: "12px 20px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  empty: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
  },

};

export default QRPayment;