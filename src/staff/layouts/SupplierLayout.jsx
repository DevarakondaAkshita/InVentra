import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";

function SupplierLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Right Side */}
      <div
        style={{
          marginLeft: "250px",
          width: "calc(100% - 250px)",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />

        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default SupplierLayout;