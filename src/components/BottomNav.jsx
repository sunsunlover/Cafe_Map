
import { useNavigate, useLocation } from "react-router-dom";
import "./BottomNav.css";

import {
  FaMapMarkedAlt,
  FaHeart,
  FaSearch,
  FaRegQuestionCircle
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
        onClick={() => navigate("/map", { state: null })}
      >
        <FaMapMarkedAlt size={28} />
      </button>

      <button
        className={currentPath === "/list" ? "active" : ""}
        onClick={() => navigate("/list")}
      >
        <FaHeart size={28} />
      </button>

<button
  className={currentPath === "/search" ? "active" : ""}
  onClick={() =>
    navigate("/search", {
      state: { resetSearch: true },
    })
  }
>
  <FaSearch size={28} />
</button>

      <button
        className={currentPath === "/memory" ? "active" : ""}
        onClick={() => navigate("/memory")}
      >
        <BsCalendar3 size={28} />
      </button>

      <button
        className={currentPath === "/help" ? "active" : ""}
        onClick={() => navigate("/help")}
      >
        <FaRegQuestionCircle size={28} />
      </button>

    </div>
  );
}

export default BottomNav;
