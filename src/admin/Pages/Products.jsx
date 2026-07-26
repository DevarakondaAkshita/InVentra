import { useState, useEffect } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch Products
  const fetchProducts = async () => {
  try {
    const res = await axios.get("http://localhost:5000/api/product");

    console.log("Fetched:", res.data);

    if (res.data.success) {
      setProducts(res.data.data || []);
    }
  } catch (err) {
    console.error(err);
  }
};

  // Add / Update Product
const handleSubmit = async (e) => {
  e.preventDefault();

  const productData = {
    name: productName.trim(),
    category: category.trim(),
    price: Number(price),
    quantity: Number(quantity),
  };

  console.log("Sending:", productData);

  try {
    let response;

    if (editId) {
      response = await axios.put(
        `http://localhost:5000/api/product/${editId}`,
        productData
      );

      alert("Product Updated Successfully");
    } else {
      response = await axios.post(
        "http://localhost:5000/api/product",
        productData
      );

      alert("Product Added Successfully");
    }

    console.log("Response:", response.data);

    clearForm();

    fetchProducts();

  } catch (err) {
    console.error("Error:", err);

    if (err.response) {
      console.log("Backend Response:", err.response.data);
      alert(err.response.data.message);
    } else {
      alert("Cannot connect to backend");
    }
  }
};

  // Edit Product
  const editProduct = (product) => {
    setProductName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setQuantity(product.quantity);
    setEditId(product._id);
  };

  // Delete Product
  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/product/${id}`);

      alert("Deleted Successfully");

      await fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };

  // Clear Form
  const clearForm = () => {
    setProductName("");
    setCategory("");
    setPrice("");
    setQuantity("");
    setEditId(null);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ marginBottom: "25px" }}>Products Management</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          style={inputStyle}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={inputStyle}
          required
        />

        <button type="submit" style={buttonStyle}>
          {editId ? "Update Product" : "Add Product"}
        </button>

        {editId && (
          <button
            type="button"
            style={cancelButton}
            onClick={clearForm}
          >
            Cancel
          </button>
        )}
      </form>

      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#2563eb", color: "#fff" }}>
            <th style={th}>Name</th>
            <th style={th}>Category</th>
            <th style={th}>Price</th>
            <th style={th}>Quantity</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="5" style={td}>
                No Products Found
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product._id}>
                <td style={td}>{product.name}</td>
                <td style={td}>{product.category}</td>
                <td style={td}>₹{product.price}</td>
                <td style={td}>{product.quantity}</td>

                <td style={td}>
                  <button
                    style={editButton}
                    onClick={() => editProduct(product)}
                  >
                    Edit
                  </button>

                  <button
                    style={deleteButton}
                    onClick={() => deleteProduct(product._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

const inputStyle = {
  width: "180px",
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "5px",
  cursor: "pointer",
};

const cancelButton = {
  background: "#6b7280",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "5px",
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const th = {
  padding: "15px",
};

const td = {
  padding: "15px",
  textAlign: "center",
  borderBottom: "1px solid #ddd",
};

const editButton = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "8px 15px",
  marginRight: "10px",
  borderRadius: "5px",
  cursor: "pointer",
};

const deleteButton = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Products;