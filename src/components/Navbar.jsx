import { Bell, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const logout = () => {

    localStorage.removeItem("loggedIn");
    localStorage.removeItem("username");

    navigate("/login");

  };

  return (

    <div
      style={{
        height: "80px",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 40px",
        borderBottom: "1px solid #1e293b",
        background: "#0F172A",
        color: "white",
        gap: "20px"
      }}
    >

      <Bell
        size={26}
        style={{ cursor: "pointer" }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}
      >

        <UserCircle size={35} />

        <span>{username}</span>

      </div>

      <LogOut
        size={26}
        style={{ cursor: "pointer" }}
        onClick={logout}
      />

    </div>

  );

}

export default Navbar;