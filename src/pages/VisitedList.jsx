import { useNavigate } from "react-router-dom";
import "./cafehome.css";

function VisitedList() {
  const navigate = useNavigate();

  return (
    <div className="list-container">
      <h1>行ったところ</h1>

      <button onClick={() => navigate("/visited/cafe")}>
        Cafe
      </button>
      
     <button onClick={() => navigate("/category/kissa")}>
        喫茶店
      </button>

      <button onClick={() => navigate("/visited/bakery")}>
        ベーカリー
      </button>

      <button onClick={() => navigate("/visited/restaurant")}>
        レストラン
      </button>
      
      <button onClick={() => navigate("/visited/nature")}>
        自然
      </button>

      <button onClick={() => navigate("/visited/museum")}>
        博物館
      </button>

      <button onClick={() => navigate("/visited/nightview")}>
        夜景
      </button>

    </div>
  );
}

export default VisitedList;