function ChatBox() {
  return (
    <div
      style={{
        background: "#16213e",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <h3>Citizen Fraud Shield</h3>

      <input
        placeholder="Ask anything..."
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "15px",
        }}
      />
    </div>
  );
}

export default ChatBox;