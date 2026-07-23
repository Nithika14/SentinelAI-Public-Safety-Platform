import { useState } from "react";
import Layout from "../components/Layout";
import FraudGraphView from "../components/FraudGraphView";
import api from "../services/api";

function FraudGraph() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) {
      alert("Please enter transaction details.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/fraud/", {
        text,
      });

      setResult(response.data);
    } catch (err) {
      console.log(err);
      alert("Unable to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>

      <h1>🕸 Fraud Network Intelligence</h1>

      <p
        style={{
          color: "#94A3B8",
          marginBottom: 25,
        }}
      >
        Analyze suspicious transactions and visualize fraud connections.
      </p>

      <textarea
        rows={8}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Example:
Account A transferred ₹50,000 to Account B.
Account B transferred ₹45,000 to Wallet C."
        style={{
          width: "100%",
          padding: 20,
          background: "#1E293B",
          color: "white",
          border: "none",
          borderRadius: 10,
          fontSize: 16,
        }}
      />

      <br />
      <br />

      <button
        onClick={analyze}
        style={{
          padding: "12px 25px",
          fontSize: 18,
          border: "none",
          borderRadius: 10,
          background: "#2563EB",
          color: "white",
          cursor: "pointer",
        }}
      >
        {loading ? "Analyzing..." : "Analyze Network"}
      </button>

      {result && (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 20,
              marginTop: 35,
            }}
          >
            <div
              style={{
                background: "#1E293B",
                padding: 20,
                borderRadius: 10,
              }}
            >
              <h3>Risk Level</h3>
              <h1 style={{ color: "#EF4444" }}>{result.risk}</h1>
            </div>

            <div
              style={{
                background: "#1E293B",
                padding: 20,
                borderRadius: 10,
              }}
            >
              <h3>Risk Score</h3>
              <h1>{result.score}</h1>
            </div>
          </div>

          <div
            style={{
              background: "#1E293B",
              marginTop: 30,
              padding: 25,
              borderRadius: 10,
            }}
          >
            <h2>AI Summary</h2>

            <p
              style={{
                color: "#CBD5E1",
                lineHeight: 1.8,
              }}
            >
              {result.summary}
            </p>
          </div>

          <div
            style={{
              marginTop: 30,
            }}
          >
            <h2>Fraud Network</h2>

            <FraudGraphView
              connections={result.connections}
            />
          </div>
        </>
      )}

    </Layout>
  );
}

export default FraudGraph;