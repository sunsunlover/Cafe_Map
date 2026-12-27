
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './cafehome.css';
import startrogo from "../assets/startrogo.png";

function Rogo() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/Map");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="container">
      <img
        className="photo-box"
        src={startrogo}
        alt="スタートロゴ"
      />
    </div>
  );
}

export default Rogo;
