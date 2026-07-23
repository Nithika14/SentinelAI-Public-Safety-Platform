import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {

    if (username === "admin" && password === "admin123") {

      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("username", username);

      navigate("/");

    } else {

      alert("Invalid Username or Password");

    }
  };

  return (

    <div className="loginPage">

      <div className="loginCard">

        <h1>🛡 Sentinel AI</h1>

        <p>AI Powered Public Safety Platform</p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button onClick={login}>
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;