import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function AdminLayout() {
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div style={styles.main}>
        <Navbar />

        <main style={styles.content}>
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f5f7fb",
  },

  sidebar: {
    width: "250px",
    backgroundColor: "#1e293b",
    color: "#fff",
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    overflowY: "auto",
  },

  main: {
    flex: 1,
    marginLeft: "250px",
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },

  content: {
    flex: 1,
    padding: "25px",
    backgroundColor: "#f8fafc",
  },
};

export default AdminLayout;