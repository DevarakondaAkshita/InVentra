function SearchBar({ searchTerm, setSearchTerm, placeholder = "Search..." }) {
  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  container: {
    margin: "15px 0",
  },

  input: {
    width: "100%",
    maxWidth: "350px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "15px",
  },
};

export default SearchBar;