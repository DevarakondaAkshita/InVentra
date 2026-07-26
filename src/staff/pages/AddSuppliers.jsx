import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddSupplier() {

  const navigate = useNavigate();

  const [supplier, setSupplier] = useState({
    supplierName: "",
    email: "",
    phone: "",
    address: "",
  });

  function handleChange(e) {
    setSupplier({
      ...supplier,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {

    e.preventDefault();

    console.log(supplier);

    alert("Supplier Added Successfully");

    // Backend API will be added here later

    navigate("/admin/suppliers");

  }

  return (

    <div style={styles.container}>

      <h1 style={styles.heading}>
        Add Supplier
      </h1>

      <form
        onSubmit={handleSubmit}
        style={styles.form}
      >

        <label>Supplier Name</label>

        <input
          type="text"
          name="supplierName"
          value={supplier.supplierName}
          onChange={handleChange}
          placeholder="Enter Supplier Name"
          style={styles.input}
          required
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          value={supplier.email}
          onChange={handleChange}
          placeholder="Enter Email"
          style={styles.input}
          required
        />

        <label>Phone Number</label>

        <input
          type="text"
          name="phone"
          value={supplier.phone}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          style={styles.input}
          required
        />

        <label>Address</label>

        <textarea
          name="address"
          value={supplier.address}
          onChange={handleChange}
          placeholder="Enter Address"
          rows="4"
          style={styles.textarea}
          required
        />

        <div style={styles.buttonContainer}>

          <button
            type="submit"
            style={styles.submitButton}
          >
            Add Supplier
          </button>

          <button
            type="button"
            style={styles.cancelButton}
            onClick={() => navigate("/admin/suppliers")}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>

  );

}

const styles = {

  container: {
    padding: "30px",
  },

  heading: {
    marginBottom: "25px",
    color: "#1f2937",
  },

  form: {
    maxWidth: "700px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
    outline: "none",
  },

  textarea: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
    resize: "vertical",
    outline: "none",
  },

  buttonContainer: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },

  submitButton: {
    flex: 1,
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },

  cancelButton: {
    flex: 1,
    background: "#6b7280",
    color: "#ffffff",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },

};

export default AddSupplier;