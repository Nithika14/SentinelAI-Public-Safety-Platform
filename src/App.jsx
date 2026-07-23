import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import ScamDetection from "./pages/ScamDetection";
import CounterfeitDetection from "./pages/CounterfeitDetection";
import FraudGraph from "./pages/FraudGraph";
import CrimeMap from "./pages/CrimeMap";
import CitizenShield from "./pages/CitizenShield";
import Reports from "./pages/Reports";

function PrivateRoute({ children }) {

  const loggedIn = localStorage.getItem("loggedIn");

  return loggedIn ? children : <Navigate to="/login" />;

}

function App() {

  return (

    <Routes>

      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/scam"
        element={
          <PrivateRoute>
            <ScamDetection />
          </PrivateRoute>
        }
      />

      <Route
        path="/counterfeit"
        element={
          <PrivateRoute>
            <CounterfeitDetection />
          </PrivateRoute>
        }
      />

      <Route
        path="/fraud"
        element={
          <PrivateRoute>
            <FraudGraph />
          </PrivateRoute>
        }
      />

      <Route
        path="/crime-map"
        element={
          <PrivateRoute>
            <CrimeMap />
          </PrivateRoute>
        }
      />

      <Route
        path="/citizen"
        element={
          <PrivateRoute>
            <CitizenShield />
          </PrivateRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <PrivateRoute>
            <Reports />
          </PrivateRoute>
        }
      />

    </Routes>

  );

}

export default App;