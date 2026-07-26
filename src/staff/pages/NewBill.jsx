import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SupplierLayout from "../layouts/SupplierLayout";

function NewBill() {
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState("");

  const [item, setItem] = useState({
    name: "",
    price: "",
    quantity: "",
  });

  const [items, setItems] = useState([]);

  const handleChange = (e) => {
    setItem({
      ...item,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = (e) => {
    e.preventDefault();

    if (
      item.name.trim() === "" ||
      item.price === "" ||
      item.quantity === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    const newItem = {
      id: Date.now(),
      ...item,
    };

    setItems([...items, newItem]);

    setItem({
      name: "",
      price: "",
      quantity: "",
    });
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const totalAmount = items.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const proceedToCart = () => {
    if (items.length === 0) {
      alert("Please add at least one product.");
      return;
    }

    navigate("/cart", {
      state: {
        customerName:
          customerName || "Walk-in Customer",
        items,
        total: totalAmount,
        billDate: new Date().toLocaleString(),
      },
    });
  };

  return (
    <SupplierLayout>
      <div style={styles.container}>
        <h1 style={styles.heading}>Create New Bill</h1>

        <div style={styles.formCard}>
          <input
            type="text"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) =>
              setCustomerName(e.target.value)
            }
            style={styles.input}
          />

          <form
            onSubmit={addItem}
            style={styles.form}
          >
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={item.name}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={item.price}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={item.quantity}
              onChange={handleChange}
              style={styles.input}
            />

            <button
              type="submit"
              style={styles.addButton}
            >
              Add Item
            </button>
          </form>
        </div>

        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Product</th>
                <th style={styles.th}>Price</th>
                <th style={styles.th}>Quantity</th>
                <th style={styles.th}>Total</th>
                <th style={styles.th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    style={styles.noData}
                  >
                    No Products Added
                  </td>
                </tr>
              ) : (
                items.map((item) => (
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
                      ₹
                      {Number(item.price) *
                        Number(item.quantity)}
                    </td>

                    <td style={styles.td}>
                      <button
                        onClick={() =>
                          removeItem(item.id)
                        }
                        style={styles.removeButton}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div style={styles.footer}>
          <h2>Total Amount : ₹{totalAmount}</h2>

          <button
            onClick={proceedToCart}
            style={styles.paymentButton}
          >
            Proceed to Cart
          </button>
        </div>
      </div>
    </SupplierLayout>
  );
}

const styles = {
  container: {
    padding: "20px",
  },

  heading: {
    marginBottom: "20px",
    color: "#1f2937",
  },

  formCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    marginBottom: "25px",
  },

  form: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
    marginTop: "20px",
  },

  input: {
    padding: "10px",
    width: "220px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  },

  addButton: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  tableCard: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  th: {
    background: "#2563eb",
    color: "#fff",
    padding: "12px",
    textAlign: "center",
  },

  td: {
    padding: "12px",
    textAlign: "center",
    borderBottom: "1px solid #ddd",
  },

  noData: {
    padding: "25px",
    textAlign: "center",
    color: "#666",
  },

  removeButton: {
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  footer: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  paymentButton: {
    background: "#16a34a",
    color: "#fff",
    border: "none",
    padding: "12px 25px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
};

export default NewBill;