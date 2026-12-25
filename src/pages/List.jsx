import { useNavigate } from "react-router-dom";
import './cafehome.css';

import { BsCupHotFill, BsTree, BsForkKnife} from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
import { ImCheckmark } from "react-icons/im";
import { LuCroissant} from "react-icons/lu";
import { PiBank, PiMountainsFill, PiCoffeeBold } from "react-icons/pi";
import { SlCup } from "react-icons/sl";
import { GiNoodles } from "react-icons/gi";
import { LuFerrisWheel } from "react-icons/lu";
function List() {
  const navigate = useNavigate();
 
  return (
    <div className="list-container">
      <h1>保存リスト</h1>
      <FaHeart size={25} color="red"/>
      <h2>お気に入り</h2>
      <div className="category-grid">

      <button onClick={() => navigate("/category/cafe")}>
        <BsCupHotFill size={25} />
        <span>カフェ</span>
      </button>

      <button onClick={() => navigate("/category/kissa")}>
        <SlCup size={25} />
        <span>喫茶店</span>
      </button>

      <button onClick={() => navigate("/category/bakery")}>
        <LuCroissant size={25} />
        <span>ベーカリー</span>
      </button>

      <button onClick={() => navigate("/category/restaurant")}>
        <BsForkKnife size={25} />
        <span>レストラン</span>
      </button>

      <button onClick={() => navigate("/category/noodle")}>
        <GiNoodles size={25} />
        <span>ラーメン</span>
      </button>

      <button onClick={() => navigate("/category/nature")}>
        <BsTree size={25} />
        <span>自然</span>
      </button>

      <button onClick={() => navigate("/category/museum")}>
        <PiBank size={25} />
        <span>博物館・美術館</span>
      </button>

      <button onClick={() => navigate("/category/view")}>
        <PiMountainsFill size={25} />
        <span>展望</span>
      </button>

      <button onClick={() => navigate("/category/amusement")}>
        <LuFerrisWheel size={25} />
        <span>アミューズメント</span>
      </button>      


    </div>

      {/* 行ったところ */}
            <ImCheckmark size={25} color="green"/>
      <h2 className="visited-title">行ったところ</h2>

      <div className="category-grid">
        <button onClick={() => navigate("/visited/cafe")}>
        <BsCupHotFill size={25} />
        <span>カフェ</span>
        </button>

        <button onClick={() => navigate("/visited/kissa")}>
          <SlCup size={25} />
          <span>喫茶店</span>
        </button>

        <button onClick={() => navigate("/visited/bakery")}>
          <LuCroissant size={25} />
          <span>ベーカリー</span>
        </button>

        <button onClick={() => navigate("/visited/restaurant")}>
          <BsForkKnife size={25} />
          <span>レストラン</span>
        </button>

      <button onClick={() => navigate("/category/noodle")}>
        <PiCoffeeBold size={25} />
        <span>ラーメン</span>
      </button>

        <button onClick={() => navigate("/visited/nature")}>
          <BsTree size={25} />
          <span>自然</span>
        </button>

        <button onClick={() => navigate("/visited/museum")}>
          <PiBank size={25} />
          <span>博物館・美術館
          </span>
        </button>

        <button onClick={() => navigate("/visited/view")}>
          <PiMountainsFill size={25} />
          <span>展望</span>
        </button>

      <button onClick={() => navigate("/category/amusement")}>
        <PiMountainsFill size={25} />
        <span>アミューズメント</span>
      </button>          


      </div>


 </div>

  );
}

export default List;