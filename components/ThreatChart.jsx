import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", threats: 22 },
  { day: "Tue", threats: 35 },
  { day: "Wed", threats: 18 },
  { day: "Thu", threats: 42 },
  { day: "Fri", threats: 55 },
  { day: "Sat", threats: 30 },
  { day: "Sun", threats: 48 },
];

function ThreatChart() {
  return (
    <div
      style={{
        background: "#1E293B",
        padding: "25px",
        borderRadius: "15px",
      }}
    >
      <h2>Weekly Threat Analytics</h2>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            dataKey="threats"
            stroke="#3B82F6"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ThreatChart;