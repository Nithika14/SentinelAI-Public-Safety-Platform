function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        background: "#1E293B",
        padding: "25px",
        borderRadius: "15px",
        borderLeft: `6px solid ${color}`,
        boxShadow: "0 5px 15px rgba(0,0,0,.3)",
      }}
    >
      <h3
        style={{
          color: "#94A3B8",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          fontSize: "40px",
          color,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatCard;