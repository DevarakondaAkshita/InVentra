function Modal({ isOpen, title, children, onClose }) {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3>{title}</h3>

          <button onClick={onClose}>✖</button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "450px",
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  },
};

export default Modal;