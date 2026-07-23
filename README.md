# 🛡️ SentinelAI
### AI-Powered Public Safety Intelligence Platform

> An intelligent cyber safety platform that helps citizens detect scams, identify counterfeit currency, visualize crime trends, receive AI-powered cyber guidance, and report cybercrime through a unified dashboard.

---

# 📌 Overview

SentinelAI is an AI-powered public safety platform developed for **ET AI Hackathon 2.0**. The project aims to improve cyber awareness and public safety by integrating Artificial Intelligence, fraud analytics, crime visualization, and citizen support into one intelligent system.

The platform empowers users to detect online scams, analyze suspicious messages, identify counterfeit currency, visualize crime hotspots, report cybercrime, and receive AI-powered cyber safety guidance.

---

# 🚀 Features

✅ Secure Login

✅ Interactive Dashboard

✅ AI Scam Detection

✅ Counterfeit Currency Detection

✅ Fraud Network Analytics

✅ Crime Heatmap

✅ Citizen Fraud Shield (AI Assistant)

✅ Cyber Crime Reporting

✅ Complaint Tracking

✅ PDF Report Generation

---

# 🎯 Problem Statement

Cybercrime is increasing rapidly through phishing emails, fake investment schemes, OTP scams, UPI fraud, QR code scams, identity theft, digital arrest scams, and counterfeit currency circulation.

Many citizens cannot easily identify these threats or know how to report them. Existing systems are fragmented and lack intelligent assistance.

SentinelAI solves this challenge by providing an integrated AI-powered public safety platform.

---

# 💡 Proposed Solution

SentinelAI combines Artificial Intelligence with cybercrime reporting, fraud analytics, interactive dashboards, and crime visualization.

The platform enables users to

- Detect suspicious online messages
- Identify scam patterns
- Verify counterfeit currency
- View crime hotspots
- Ask AI about cyber safety
- Report cybercrime
- Track complaint progress
- Download complaint reports as PDF

---

# 🏗️ System Architecture

```
                                ┌──────────────────────────────┐
                                │          End User            │
                                │ (Citizen / Investigator)     │
                                └──────────────┬───────────────┘
                                               │
                                               ▼
                    ┌──────────────────────────────────────────────┐
                    │              React Frontend                  │
                    │                                              │
                    │ • Login                                      │
                    │ • Dashboard                                 │
                    │ • Scam Detection                            │
                    │ • Counterfeit Detection                     │
                    │ • Fraud Analytics                           │
                    │ • Crime Heatmap                             │
                    │ • Citizen Shield                            │
                    │ • Report Complaint                          │
                    └──────────────┬───────────────────────────────┘
                                   │
                              REST API
                                   │
                                   ▼
                    ┌──────────────────────────────────────────────┐
                    │              FastAPI Backend                 │
                    │                                              │
                    │ Authentication                              │
                    │ AI Services                                 │
                    │ Complaint Management                        │
                    │ PDF Generation                              │
                    └──────────────┬───────────────────────────────┘
                                   │
          ┌────────────────────────┼────────────────────────┐
          ▼                        ▼                        ▼
   Gemini AI               Rule-Based Engine          JSON Database
          │                        │                        │
          └──────────────┬─────────┴──────────────┬────────┘
                         ▼                        ▼
                 ReportLab PDF             Leaflet Maps
```

---

# 🔄 System Workflow

```
User Login
     │
     ▼
Dashboard
     │
     ├────────► AI Scam Detection
     │
     ├────────► Counterfeit Detection
     │
     ├────────► Fraud Analytics
     │
     ├────────► Crime Heatmap
     │
     ├────────► Citizen Fraud Shield
     │
     └────────► Cyber Crime Reporting
                     │
                     ▼
             Complaint Tracking
                     │
                     ▼
             PDF Report Download
```

---

# 🖥️ Modules

## 🔐 Login

A simple authentication page that allows users to securely access the SentinelAI dashboard.

---

## 📊 Dashboard

Provides an overview of

- Scam Alerts
- Fraud Analytics
- Crime Statistics
- Complaint Summary
- Weekly Reports

---

## 🤖 AI Scam Detection

Users can paste

- WhatsApp Messages
- SMS
- Emails
- Call Transcripts

The AI analyzes the content and returns

- Risk Level
- Risk Score
- Scam Reasons
- Safety Recommendations

---

## 💵 Counterfeit Currency Detection

Users upload an image of an Indian currency note.

The system analyzes visible security features and predicts whether the note appears genuine or counterfeit.

---

## 📈 Fraud Network Analytics

Interactive graphs display fraud patterns, transaction relationships, and cybercrime trends to support better analysis.

---

## 🗺️ Crime Heatmap

Visualizes reported cybercrime incidents across cities using an interactive map.

Users can search locations and identify crime hotspots.

---

## 🛡️ Citizen Fraud Shield

An AI-powered chatbot that answers questions related to

- OTP Fraud
- UPI Scam
- Digital Arrest
- QR Code Scam
- Banking Fraud
- Cybercrime
- Online Safety

---

## 📝 Cyber Crime Reporting

Users can

- Register complaints
- Submit incident details
- Generate Complaint ID
- Track complaint status
- Download complaint PDF

---

# ⚙️ Technology Stack

## Frontend

- React.js
- Vite
- CSS
- Axios

---

## Backend

- FastAPI
- Python

---

## AI

- Gemini API
- Rule-Based Scam Detection

---

## Data Storage

- JSON Database

---

## Visualization

- Leaflet Maps
- Recharts

---

## Reporting

- ReportLab PDF

---

# 📂 Project Structure

```
SentinelAI
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│
├── backend
│   ├── routes
│   ├── services
│   ├── models
│   ├── reports.json
│   ├── main.py
│   └── requirements.txt
│
└── README.md
```

---

# 🎯 Key Benefits

- Improves cyber awareness
- Simplifies cybercrime reporting
- Detects suspicious online activities
- Helps identify counterfeit currency
- Visualizes cybercrime trends
- Provides AI-based cyber guidance
- Generates downloadable complaint reports

---

# 🔮 Future Enhancements

- Aadhaar Authentication
- Mobile Application
- Voice Scam Detection
- SMS Fraud Detection
- Email Alerts
- Police Integration
- Cloud Deployment
- Real-Time Crime Analytics

---

# 👨‍💻 Developed By

**Nithika**

B.E. Computer Science and Engineering

ET AI Hackathon 2.0

---

# 📄 License

This project was developed for educational and hackathon purposes.

---

# ⭐ If you found this project useful, don't forget to Star this repository!
