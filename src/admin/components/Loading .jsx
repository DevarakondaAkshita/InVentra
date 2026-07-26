function Loading() {
  return (
    <div style={styles.container}>
      <h2>Loading...</h2>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "300px",
    fontSize: "20px",
    fontWeight: "bold",
  },
};

export default Loading;