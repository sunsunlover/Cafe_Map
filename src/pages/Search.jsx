
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Search.css";

function Search() {
  const [activeTab, setActiveTab] = useState("search");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedAreas, setSelectedAreas] = useState([]);

  const navigate = useNavigate();

  const categories = [
    { label: "カフェ", value: "cafe" },
    { label: "喫茶店", value: "kissa" },
    { label: "コーヒー", value: "coffee" },
    { label: "ベーカリー", value: "bakery" },
    { label: "レストラン", value: "restaurant" },
    { label: "自然", value: "nature" },
    { label: "博物館", value: "museum" },
    { label: "夜景", value: "nightview" },
  ];

  const areas = [
    "足立区", "墨田区", "江東区",
    "葛飾区", "江戸川区", "北区",
    "文京区", "板橋区", "杉並区",
    "中野区", "世田谷区", "目黒区",
    "大田区", "品川区", "新宿区",
    "台東区", "千代田区", "中央区",
    "港区",
  ];

  // カテゴリー選択
  const toggleCategory = (value) => {
    setSelectedCategories((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // 地区選択
  const toggleArea = (value) => {
    setSelectedAreas((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // 検索
  const handleSearch = () => {
    navigate("/Map", {
      state: {
        searchFilters: {
          categories: selectedCategories,
          areas: selectedAreas,
        },
      },
    });
  };

  return (
    <div className="search-container">

      {/* タブ切り替え */}
      <div className="search-tabs">
        <button
          className={`search-tab ${activeTab === "search" ? "active" : ""}`}
          onClick={() => setActiveTab("search")}
        >
          検索
        </button>

        <button
          className={`search-tab ${activeTab === "suggest" ? "active" : ""}`}
          onClick={() => setActiveTab("suggest")}
        >
          提案
        </button>
      </div>

      <div className="search-content">

        {activeTab === "search" ? (
          <div className="search-form">

            <h2>カテゴリー</h2>
            <p>気になるカテゴリーを選択してね</p>

            <div className="category-check-list">
              {categories.map((category) => (
                <label key={category.value} className="search-check-item">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category.value)}
                    onChange={() => toggleCategory(category.value)}
                  />
                  <span>{category.label}</span>
                </label>
              ))}
            </div>

            <h2>地区</h2>
            <p>行きたい地区を選択してね</p>

            <div className="area-check-list">
              {areas.map((area) => (
                <label key={area} className="search-check-item">
                  <input
                    type="checkbox"
                    checked={selectedAreas.includes(area)}
                    onChange={() => toggleArea(area)}
                  />
                  <span>{area}</span>
                </label>
              ))}
            </div>

            <button
              className="search-submit"
              onClick={handleSearch}
            >
              検索
            </button>

          </div>
        ) : (
          <div>
            <h2>提案</h2>
            {/* ここに提案画面を作る */}
          </div>
        )}

      </div>
    </div>
  );
}

export default Search;
