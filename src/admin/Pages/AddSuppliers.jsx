import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddSupplier() {
  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/supplier",
        supplier
      );

      alert("Supplier Added Successfully");

      navigate("/admin/suppliers");

    } catch (error) {
      console.log(error);
      alert("Error adding supplier");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add Supplier</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <input
          type="text"
          name="supplierName"
          placeholder="Supplier Name"
          value={supplier.supplierName}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={supplier.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={supplier.phone}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={supplier.address}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Add Supplier
        </button>

      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    width: "400px",
    gap: "15px",
  },

  input: {
    padding: "12px",
    fontSize: "16px",
  },

  button: {
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px",
    cursor: "pointer",
    borderRadius: "6px",
  },
};

export default AddSupplier;