import { useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

function ScamDetection() {

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const analyze = async () => {

    if (!text.trim()) {
      alert("Please enter a suspicious message.");
      return;
    }

    try {

      setLoading(true);

      const response = await api.post("/scam/analyze", {
        text: text,
      });

      setResult(response.data.analysis);

    } catch (err) {

      console.log(err);

      alert("Unable to connect to backend.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <Layout>

      <h1>📞 AI Scam Detection</h1>

      <p
        style={{
          color: "#94A3B8",
          marginTop: 10,
          marginBottom: 30,
        }}
      >
        Paste any suspicious WhatsApp message, SMS, Email or Call transcript.
      </p>

      <textarea

        rows={12}

        value={text}

        onChange={(e) => setText(e.target.value)}

        placeholder="Paste suspicious conversation here..."

        style={{
          width: "100%",
          padding: "20px",
          background: "#1E293B",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: "16px",
          resize: "vertical",
        }}

      />

      <br />
      <br />

      <button

        onClick={analyze}

        style={{
          background: "#2563EB",
          color: "white",
          padding: "14px 30px",
          border: "none",
          borderRadius: "10px",
          fontSize: "18px",
        }}

      >

        {loading ? "Analyzing..." : "🔍 Analyze Scam"}

      </button>

      {

        result &&

        <div

          style={{

            marginTop: "35px",

            background: "#1E293B",

            padding: "25px",

            borderRadius: "15px",

            whiteSpace: "pre-wrap",

            lineHeight: 1.8,

            borderLeft: "5px solid #EF4444",

          }}

        >

          <h2>🤖 AI Analysis</h2>

          <hr
            style={{
              margin: "15px 0",
            }}
          />

          {result}

        </div>

      }

    </Layout>

  );

}

export default ScamDetection;