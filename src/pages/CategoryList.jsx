import { useLocation, useNavigate } from "react-router-dom";
import { cafes } from "../data/cafesinformation";
import "./cafehome.css";

function CategoryList() {
  const location = useLocation();
  const navigate = useNavigate();

  const category = location.pathname.split("/")[2];

  const savedCafes =
    JSON.parse(localStorage.getItem("savedCafes")) || [];

const categoryCafes = savedCafes
  .map((savedCafe) => {
    const currentCafe = cafes.find(
      (cafe) => String(cafe.id) === String(savedCafe.id)
    );

    return currentCafe
      ? { ...savedCafe, ...currentCafe }
      : savedCafe;
  })
  .filter((cafe) => cafe.category === category);

  return (
    <div className="category-list-container">
      <h1>{category}</h1>

      <div className="cafe-list">
        {categoryCafes.map((cafe) => (
          <div
             className="cafe-card"
             key={cafe.id}
             onClick={() =>
               navigate("/map", {
                 state: { cafeId: cafe.id }
              })
              }
             >

<div className="cafe-card-image-wrapper">
  <img
    src={cafe.image || cafe.images?.[0]}
    alt={cafe.name}
    className="cafe-card-image"
  />

  {cafe.imageCredit && (
    <span className="cafe-image-credit">
      {cafe.imageCredit}
    </span>
  )}
</div>

            <div className="cafe-card-info">
              <h2>{cafe.name}</h2>
              <p>{cafe.description}</p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryList;