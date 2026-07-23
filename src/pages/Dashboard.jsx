import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import AlertCard from "../components/AlertCard";
import ThreatChart from "../components/ThreatChart";

function Dashboard() {
  return (
    <Layout>

      <h1
        style={{
          marginBottom: "10px",
          fontSize: "42px",
        }}
      >
        🛡 SentinelAI Dashboard
      </h1>

      <p
        style={{
          color: "#94A3B8",
          marginBottom: "30px",
        }}
      >
        AI Powered Public Safety Intelligence Platform
      </p>

      <div className="cardGrid">
        <StatCard
          title="Scam Alerts"
          value="1245"
          color="#EF4444"
        />

        <StatCard
          title="Counterfeit Notes"
          value="302"
          color="#F59E0B"
        />

        <StatCard
          title="Fraud Networks"
          value="68"
          color="#3B82F6"
        />

        <StatCard
          title="Citizen Reports"
          value="7842"
          color="#10B981"
        />
      </div>

      <div className="dashboardBottom">

        <ThreatChart />

        <div>

          <AlertCard
            title="Digital Arrest Scam"
            description="CBI impersonation detected"
            level="High"
          />

          <AlertCard
            title="Counterfeit ₹500 Note"
            description="Detected in Chennai"
            level="Medium"
          />

          <AlertCard
            title="Fraud Ring"
            description="3 linked accounts discovered"
            level="Low"
          />

        </div>

      </div>

    </Layout>
  );
}

export default Dashboard;