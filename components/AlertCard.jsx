function AlertCard({ title, description, level }) {
  const colors = {
    High: "#EF4444",
    Medium: "#F59E0B",
    Low: "#10B981",
  };

  return (
    <div
      style={{
        background: "#1E293B",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px",
      }}
    >
      <h3>{title}</h3>

      <p
        style={{
          color: "#CBD5E1",
          margin: "10px 0",
        }}
      >
        {description}
      </p>

      <span
        style={{
          background: colors[level],
          padding: "6px 14px",
          borderRadius: "20px",
          color: "white",
        }}
      >
        {level}
      </span>
    </div>
  );
}

export default AlertCard;