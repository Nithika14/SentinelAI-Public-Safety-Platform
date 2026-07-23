function UploadCard() {
  return (
    <div
      style={{
        background: "#16213e",
        padding: "25px",
        borderRadius: "12px",
      }}
    >
      <h2>Upload Currency Image</h2>

      <input
        type="file"
        style={{ marginTop: "20px" }}
      />
    </div>
  );
}

export default UploadCard;