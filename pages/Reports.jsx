import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import "../styles/Reports.css";

function Reports() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    incident: "",
    description: "",
  });

  const [complaintId, setComplaintId] = useState("");
  const [trackId, setTrackId] = useState("");
  const [tracking, setTracking] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Complaint
  const submitComplaint = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.city ||
      !form.incident ||
      !form.description
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/report/submit",
        form
      );

      setComplaintId(res.data.complaint_id);

      alert("Complaint Submitted Successfully!");
    } catch (err) {
      console.log(err);
      alert("Unable to submit complaint.");
    }

    setLoading(false);
  };

  // Track Complaint
  const trackComplaint = async () => {
    if (!trackId) return;

    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/report/track/${trackId}`
      );

      setTracking(res.data);
    } catch {
      alert("Complaint not found.");
    }
  };

  // Download PDF
  const downloadPDF = () => {
    window.open(
      `http://127.0.0.1:8000/api/report/pdf/${complaintId}`,
      "_blank"
    );
  };

  return (
    <Layout>
      <div className="reportsContainer">

        <h1>📝 Cyber Crime Reporting Portal</h1>

        <div className="reportCard">

          <h2>Report a Cyber Crime</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <select
            name="incident"
            value={form.incident}
            onChange={handleChange}
          >
            <option value="">Select Incident</option>
            <option>UPI Fraud</option>
            <option>OTP Scam</option>
            <option>Digital Arrest</option>
            <option>Investment Fraud</option>
            <option>Bank Fraud</option>
            <option>Identity Theft</option>
            <option>QR Code Scam</option>
          </select>

          <textarea
            rows="5"
            name="description"
            placeholder="Describe the incident..."
            value={form.description}
            onChange={handleChange}
          />

          <button
            className="submitBtn"
            onClick={submitComplaint}
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>

        </div>

        {complaintId && (
          <div className="successCard">

            <h2>✅ Complaint Submitted</h2>

            <h3>{complaintId}</h3>

            <button
              className="pdfBtn"
              onClick={downloadPDF}
            >
              Download PDF
            </button>

          </div>
        )}

        <div className="trackCard">

          <h2>🔍 Track Complaint</h2>

          <input
            placeholder="Complaint ID"
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
          />

          <button
            className="trackBtn"
            onClick={trackComplaint}
          >
            Track
          </button>

        </div>

        {tracking && (
          <div className="trackingResult">

            <h2>Complaint Details</h2>

            <p><b>Complaint ID:</b> {tracking.complaint_id}</p>

            <p><b>Status:</b> {tracking.status}</p>

            <p><b>Officer:</b> {tracking.officer}</p>

            <p><b>Priority:</b> {tracking.priority}</p>

            <p><b>City:</b> {tracking.city}</p>

            <p><b>Incident:</b> {tracking.incident}</p>

            <p><b>Description:</b></p>

            <div className="descriptionBox">
              {tracking.description}
            </div>

          </div>
        )}

      </div>
    </Layout>
  );
}

export default Reports;