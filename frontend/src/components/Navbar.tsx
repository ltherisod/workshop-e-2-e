import { useNavigate } from "react-router-dom";
import { FaBell, FaCog, FaUser } from "react-icons/fa";
import "../styles/layout.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="topbar">

      <div className="search-box">
        <input placeholder="Search" />
      </div>

      <div className="topbar-right">

        <FaBell />
        <FaCog />
        <FaUser />

        <button
          className="logout-btn"
          onClick={() => navigate("/")}
        >
          Logout
        </button>

      </div>

    </div>
  );
}