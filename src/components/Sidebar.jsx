import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaPhone,
  FaMoneyBill,
  FaProjectDiagram,
  FaMapMarkedAlt,
  FaRobot,
  FaFileAlt,
} from "react-icons/fa";

import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <h1 className="logo">🛡 SentinelAI</h1>

      <NavLink to="/" className="menuItem">
        <FaHome />
        Dashboard
      </NavLink>

      <NavLink to="/scam" className="menuItem">
        <FaPhone />
        Scam Detection
      </NavLink>

      <NavLink to="/counterfeit" className="menuItem">
        <FaMoneyBill />
        Counterfeit Detection
      </NavLink>

      <NavLink to="/fraud" className="menuItem">
        <FaProjectDiagram />
        Fraud Network
      </NavLink>

      <NavLink to="/crime-map" className="menuItem">
        <FaMapMarkedAlt />
        Crime Heatmap
      </NavLink>

      <NavLink to="/citizen" className="menuItem">
        <FaRobot />
        Citizen Shield
      </NavLink>

      <NavLink to="/reports" className="menuItem">
        <FaFileAlt />
        Reports
      </NavLink>

    </div>
  );
}