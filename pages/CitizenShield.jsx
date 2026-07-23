import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import "../styles/CitizenShield.css";

function CitizenShield() {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    const askBot = async () => {

        if (!question.trim()) {
            alert("Please enter your question.");
            return;
        }

        setLoading(true);
        setAnswer("");

        try {

            const res = await axios.post(
                "http://127.0.0.1:8000/api/chatbot/",
                {
                    message: question
                }
            );

            setAnswer(
                res.data.reply ||
                res.data.answer ||
                res.data.response ||
                "No response received."
            );

        }
        catch {

            setAnswer("Unable to connect to backend.");

        }

        setLoading(false);
    };

    return (

        <Layout>

            <div className="citizenContainer">

                <h1 className="citizenTitle">
                    🤖 Citizen Fraud Shield
                </h1>

                <div className="chatCard">

                    <h2>Ask Sentinel AI</h2>

                    <textarea
                        className="questionBox"
                        placeholder="Ask about OTP scams, Digital Arrest, UPI fraud, fake calls..."
                        value={question}
                        onChange={(e)=>setQuestion(e.target.value)}
                    />

                    <button
                        className="askButton"
                        onClick={askBot}
                    >
                        {loading ? "Thinking..." : "Ask AI"}
                    </button>

                </div>

                {answer && (

                    <div className="answerCard">

                        <h3>AI Response</h3>

                        <div className="answerText">

                            {answer}

                        </div>

                    </div>

                )}

            </div>

        </Layout>

    );
}

export default CitizenShield;