function ConfirmDelete({ onDelete, onCancel }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h3>Delete Item?</h3>

      <p>Are you sure you want to delete this record?</p>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={onDelete}
          style={{
            background: "red",
            color: "white",
            padding: "10px 20px",
            marginRight: "10px",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Delete
        </button>

        <button
          onClick={onCancel}
          style={{
            padding: "10px 20px",
            borderRadius: "6px",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ConfirmDelete;