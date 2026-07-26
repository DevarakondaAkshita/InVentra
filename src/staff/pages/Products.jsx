import { useState, useEffect } from "react";
import axios from "axios";
import SupplierLayout from "../layouts/SupplierLayout";

function Products() {
  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/product"
      );

      setProducts(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const productData = {
        name: productName,
        category,
        price: Number(price),
        quantity: Number(stock),
      };

      if (editId === null) {
        await axios.post(
          "http://localhost:5000/api/product",
          productData
        );

        alert("Product Added Successfully");
      } else {
        await axios.put(
          `http://localhost:5000/api/product/${editId}`,
          productData
        );

        alert("Product Updated Successfully");
      }

      fetchProducts();

      setProductName("");
      setCategory("");
      setPrice("");
      setStock("");
      setEditId(null);
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  const editProduct = (product) => {
    setProductName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setStock(product.quantity);
    setEditId(product._id);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/product/${id}`
      );

      fetchProducts();

      alert("Product Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

  return (
    <SupplierLayout>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#1f2937",
        }}
      >
        Products
      </h1>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
          marginBottom: "30px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
        </form>
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              background: "#2563eb",
              color: "white",
            }}
          >
            <tr>
              <th style={tableHead}>Product Name</th>
              <th style={tableHead}>Category</th>
              <th style={tableHead}>Price</th>
              <th style={tableHead}>Quantity</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td style={tableData}>{product.name}</td>
                <td style={tableData}>{product.category}</td>
                <td style={tableData}>₹ {product.price}</td>
                <td style={tableData}>{product.quantity}</td>

                <td style={tableData}>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  No Products Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </SupplierLayout>
  );
}

const inputStyle = {
  width: "220px",
  height: "45px",
  padding: "10px",
  fontSize: "16px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const buttonStyle = {
  width: "170px",
  height: "46px",
  background: "#eb9225e1",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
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

const tableHead = {
  padding: "15px",
  textAlign: "center",
};

const tableData = {
  padding: "15px",
  textAlign: "center",
  borderBottom: "1px solid #ddd",
};

export default Products;