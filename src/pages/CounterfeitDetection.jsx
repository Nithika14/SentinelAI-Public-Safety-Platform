import { useState } from "react";
import Layout from "../components/Layout";
import api from "../services/api";

function Currency() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleFile = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult("");
  };

  const analyzeCurrency = async () => {
    if (!image) {
      alert("Please select an image.");
      return;
    }

    const formData = new FormData();
    formData.append("file", image);

    try {
      setLoading(true);

      const response = await api.post(
        "/currency/analyze",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(response.data.analysis);

    } catch (err) {
      console.error(err);
      alert("Backend Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h1>💵 Counterfeit Currency Detection</h1>

      <p style={{ color: "#9ca3af", marginBottom: 30 }}>
        Upload an Indian currency note and let AI verify its authenticity.
      </p>

      <div
        style={{
          background: "#1E293B",
          padding: 30,
          borderRadius: 15,
        }}
      >
        <h2>Upload Currency Image</h2>

        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
        />

        {preview && (
          <div
            style={{
              marginTop: 25,
              textAlign: "center",
            }}
          >
            <img
              src={preview}
              alt="preview"
              style={{
                width: "350px",
                borderRadius: "12px",
                border: "3px solid #3b82f6",
              }}
            />
          </div>
        )}

        <br />

        <button
          onClick={analyzeCurrency}
          style={{
            marginTop: 20,
            padding: "12px 30px",
            fontSize: 17,
            background: "#2563EB",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          {loading ? "Analyzing..." : "🔍 Analyze Currency"}
        </button>
      </div>

      {result && (
        <div
          style={{
            marginTop: 30,
            background: "#1E293B",
            padding: 25,
            borderRadius: 15,
            whiteSpace: "pre-wrap",
            lineHeight: 1.8,
          }}
        >
          <h2>🤖 AI Analysis</h2>

          <hr />

          <div style={{ marginTop: 15 }}>
            {result}
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Currency;