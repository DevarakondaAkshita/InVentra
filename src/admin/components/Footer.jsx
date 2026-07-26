function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      <div>
        © {currentYear} Smart Inventory Tracker | Admin Dashboard
      </div>

      <div>
        Developed using React + Vite
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    height: "60px",
    backgroundColor: "#ffffff",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 25px",
    color: "#6b7280",
    fontSize: "14px",
  },
};

export default Footer;