
import { useNavigate, useLocation } from "react-router-dom";
import "./BottomNav.css";

import {
  FaMapMarkedAlt,
  FaHeart,
  FaSearch,
  FaRegQuestionCircle,
  FaUser
} from "react-icons/fa";

import { BsCalendar3 } from "react-icons/bs";

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentPath = location.pathname.toLowerCase();

  return (
    <div className="bottom-nav">

      <button
        className={currentPath === "/map" ? "active" : ""}
        onClick={() => navigate("/Map")}
      >
        <FaMapMarkedAlt size={28} />
      </button>

      <button
        className={currentPath === "/list" ? "active" : ""}
        onClick={() => navigate("/List")}
      >
        <FaHeart size={28} />
      </button>

      <button
        className={currentPath === "/search" ? "active" : ""}
        onClick={() => navigate("/Search")}
      >
        <FaSearch size={28} />
      </button>

      <button
        className={currentPath === "/memory" ? "active" : ""}
        onClick={() => navigate("/Memory")}
      >
        <BsCalendar3 size={28} />
      </button>

      <button
        className={currentPath === "/help" ? "active" : ""}
        onClick={() => navigate("/Help")}
      >
        <FaRegQuestionCircle size={28} />
      </button>

      <button
        className={currentPath === "/account" ? "active" : ""}
        onClick={() => navigate("/Account")}
      >
        <FaUser size={28} />
      </button>

    </div>
  );
}

export default BottomNav;
