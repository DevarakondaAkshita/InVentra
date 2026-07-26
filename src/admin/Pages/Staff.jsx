import { useEffect, useState } from "react";
import axios from "axios";
import API from "../../config";

function Staff() {
  const [staff, setStaff] = useState([]);

  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  // Fetch all staff from backend
  const fetchStaff = async () => {
    try {
      const res = await axios.get(`${API}/auth/staff/getAll`);
      setStaff(res.data);
    } catch (error) {
      console.log(error);
      alert("Unable to fetch staff");
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  function handleChange(e) {
    setNewStaff({
      ...newStaff,
      [e.target.name]: e.target.value,
    });
  }
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !newStaff.name ||
    !newStaff.email ||
    !newStaff.phone ||
    !newStaff.password
  ) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await axios.post(
      `${API}/auth/staff/register`,
      newStaff
    );

    alert(res.data.message);

    fetchStaff();

    setNewStaff({
      name: "",
      email: "",
      phone: "",
      password: "",
    });

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Unable to add staff"
    );
  }
};

  const deleteStaff = async (id) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this staff member?"
  );

  if (!confirmDelete) return;

  try {

    const res = await axios.delete(
      `${API}/auth/staff/${id}`
    );

    alert(res.data.message);

    fetchStaff();

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Unable to delete staff"
    );

  }

};

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Manage Staff</h1>

      <div style={styles.card}>
        <form onSubmit={handleSubmit} style={styles.form}>

          <input
            style={styles.input}
            name="name"
            placeholder="Staff Name"
            value={newStaff.name}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            name="email"
            placeholder="Email"
            value={newStaff.email}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            name="phone"
            placeholder="Phone"
            value={newStaff.phone}
            onChange={handleChange}
          />

          <input
            style={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            value={newStaff.password}
            onChange={handleChange}
          />

          <button style={styles.addBtn}>
            Add Staff
          </button>

        </form>
      </div>

      <div style={styles.tableCard}>
        <table style={styles.table}>

          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>

          <tbody>

            {staff.length === 0 ? (
              <tr>
                <td colSpan="4" style={styles.noData}>
                  No Staff Available
                </td>
              </tr>
            ) : (
              staff.map((s) => (
                <tr key={s._id}>
                  <td style={styles.td}>{s.name}</td>
                  <td style={styles.td}>{s.email}</td>
                  <td style={styles.td}>{s.phone}</td>

                  <td style={styles.td}>
                    <button style={styles.editBtn}>
                      Edit
                    </button>

                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteStaff(s._id)}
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
    </div>
  );
}

const styles = {
  container: {
    padding: "25px",
  },

  heading: {
    marginBottom: "20px",
    color: "#111827",
  },

  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    marginBottom: "30px",
    maxWidth: "500px",
  },

  form: {
    display: "grid",
    gap: "15px",
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  },

  addBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  tableCard: {
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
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
    borderBottom: "1px solid #ddd",
    textAlign: "center",
  },

  noData: {
    textAlign: "center",
    padding: "25px",
    color: "#666",
  },

  editBtn: {
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
    marginRight: "8px",
  },

  deleteBtn: {
    background: "#dc2626",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Staff;