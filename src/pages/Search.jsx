
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { cafes } from "../data/cafesinformation";
import "./Search.css";

function Search() {
  const [activeTab, setActiveTab] = useState("search");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);

  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showMoodSelection, setShowMoodSelection] = useState(false);
  const [selectedSuggestionIds, setSelectedSuggestionIds] = useState([]);
  const [selectedCafeTimes, setSelectedCafeTimes] = useState({});
  const [showRouteProposal, setShowRouteProposal] = useState(false);

// 表示するスポットの種類
const [suggestionMode, setSuggestionMode] = useState("mood");

// 保存リストのスポット
const [savedCafes, setSavedCafes] = useState([]);

  const [draggingCafeId, setDraggingCafeId] = useState(null);
  const [routeOrders, setRouteOrders] = useState({});
  const longPressTimer = useRef(null);

  const navigate = useNavigate();

  const categories = [
    { label: "カフェ", value: "cafe" },
    { label: "喫茶店", value: "kissa" },
    { label: "コーヒー", value: "coffee" },
    { label: "ベーカリー", value: "bakery" },
    { label: "レストラン", value: "restaurant" },
    { label: "自然", value: "nature" },
    { label: "博物館・美術館", value: "museum" },
    { label: "展望", value: "view" },
  ];

  const areas = [
    "足立区", "墨田区", "江東区",
    "葛飾区", "江戸川区", "北区",
    "文京区", "板橋区", "荒川区",
    "豊島区", "台東区", "千代田区",
    "中央区", "港区", "練馬区",
    "新宿区", "渋谷区", "目黒区",
    "杉並区", "中野区", "世田谷区", 
    "大田区", "品川区", 
  ];

  const moods = [
    { label: "ゆっくりしたい", value: "relax"},
    { label: "甘いものが食べたい", value: "sweets"},
    { label: "自然を感じたい", value: "nature"},
    { label: "写真を撮りたい", value: "photo"},
  ];

const moodCategoryMap = {
  relax: ["cafe", "kissa", "coffee"],
  sweets: ["cafe", "bakery"],
  nature: ["nature"],
  photo: ["nature", "museum", "view"],
};

  const toggleCategory = (value) => {
    setSelectedCategories((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleArea = (value) => {
    setSelectedAreas((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleMood = (value) => {
    setSelectedMoods((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleSuggestion = (id) => {
  setSelectedSuggestionIds((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );
};

const toggleCafeTime = (cafeId, time) => {
  setSelectedCafeTimes((prev) => {
    const currentTimes = prev[cafeId] || [];

    const newTimes = currentTimes.includes(time)
      ? currentTimes.filter((item) => item !== time)
      : [...currentTimes, time];

    return {
      ...prev,
      [cafeId]: newTimes,
    };
  });
};

  const suggestedCafes = cafes.filter((cafe) => {
  const matchedCategories = selectedMoods.flatMap(
    (mood) => moodCategoryMap[mood] || []
  );

  return matchedCategories.includes(cafe.category);
});

// 表示するスポットを切り替える
const displayCafes =
  suggestionMode === "saved"
    ? savedCafes.map((savedCafe) => {
        const currentCafe = cafes.find(
          (cafe) => String(cafe.id) === String(savedCafe.id)
        );

        return {
          ...savedCafe,
          imageCredit:
            currentCafe?.imageCredit || savedCafe.imageCredit,
        };
      })
    : suggestedCafes;

// カテゴリーごとに分類
const categoryGroups = categories
  .map((category) => ({
    ...category,
    cafes: displayCafes.filter(
      (cafe) => cafe.category === category.value
    ),
  }))
  .filter((group) => group.cafes.length > 0);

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

const handleMoodSearch = () => {
  setShowSuggestions(true);
};

// 行きたい場所ありを押したとき
const handleSavedCafeSearch = () => {
  const saved = JSON.parse(
    localStorage.getItem("savedCafes") || "[]"
  );

  setSavedCafes(saved);
  setSuggestionMode("saved");

  // 前回の時間帯選択をリセット
  setSelectedCafeTimes({});
  setRouteOrders({});

  // 保存スポット一覧に切り替え
  setShowMoodSelection(true);
  setShowSuggestions(true);
};

const handleShowSelectedOnMap = () => {
  navigate("/Map", {
    state: {
      selectedCafeIds: selectedSuggestionIds,
    },
  });
};

const handleConfirmRoute = () => {
  setShowRouteProposal(true);
};

const removeCafeFromRoute = (cafeId) => {
  setSelectedCafeTimes((prev) => {
    const updated = { ...prev };
    delete updated[cafeId];
    return updated;
  });
};

// 長押しでドラッグ開始
const handleDragStart = (cafeId) => {
  longPressTimer.current = setTimeout(() => {
    setDraggingCafeId(cafeId);
  }, 450);
};

// 長押しが成立しなかった場合はキャンセル
const handleDragCancel = () => {
  clearTimeout(longPressTimer.current);
};

// スポットを別の時間帯・順番に移動
const moveCafe = (targetTime, targetCafeId = null) => {
  if (draggingCafeId === null) return;

  const cafeId = draggingCafeId;

  // 移動先の時間帯だけに割り当てる
  setSelectedCafeTimes((prev) => ({
    ...prev,
    [cafeId]: [targetTime],
  }));

  // すべての時間帯から移動元を取り除く
  // 移動先の指定位置に挿入する
setRouteOrders((prev) => {
  const updated = { ...prev };

  // 移動先の並び順を取得
  const targetOrder = [...(updated[targetTime] || [])];

  // 移動先の位置を先に取得しておく
  const targetIndex = targetCafeId === null
    ? -1
    : targetOrder.indexOf(targetCafeId);

  // すべての時間帯から移動元を取り除く
  ["朝", "昼", "夜"].forEach((time) => {
    updated[time] = (updated[time] || []).filter(
      (id) => id !== cafeId
    );
  });

  // 移動先の並び順を取得し直す
  const newTargetOrder = updated[targetTime] || [];

  // 指定した場所に挿入
  if (targetIndex >= 0) {
    newTargetOrder.splice(targetIndex, 0, cafeId);
  } else {
    newTargetOrder.push(cafeId);
  }

  updated[targetTime] = newTargetOrder;

  return updated;
});

  handleDragEnd();
};

// ドラッグ終了
const handleDragEnd = () => {
  clearTimeout(longPressTimer.current);
  setDraggingCafeId(null);
};

  return (
    <div className="search-container">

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
            <p></p>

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
            <p></p>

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

            <button className="search-submit" onClick={handleSearch}>
              検索
            </button>

          </div>
) : (
<div className="suggest-form">

  {/* 最初の選択画面 */}
{showRouteProposal ? (
  <>
    <h2>ルート提案</h2>

{["朝", "昼", "夜"].map((time) => {
  const timeCafes = displayCafes
    .filter((cafe) =>
      (selectedCafeTimes[cafe.id] || []).includes(time)
    )
    .sort((a, b) => {
      const order = routeOrders[time] || [];
      return (
        (order.indexOf(a.id) === -1 ? 9999 : order.indexOf(a.id)) -
        (order.indexOf(b.id) === -1 ? 9999 : order.indexOf(b.id))
      );
    });

  return (
    <div
      key={time}
      className={`route-time-section route-${time}`}
      onPointerUp={() => moveCafe(time)}
    >
      <h3>{time}</h3>

      {timeCafes.length > 0 ? (
        <div className="route-cafe-list">
          {timeCafes.map((cafe) => (
            <div
              key={cafe.id}
              className={`route-cafe-card ${
                draggingCafeId === cafe.id ? "dragging" : ""
              }`}
              onPointerDown={() => handleDragStart(cafe.id)}
              onPointerUp={(e) => {
                e.stopPropagation();
                moveCafe(time, cafe.id);
              }}
              onPointerLeave={handleDragCancel}
              onContextMenu={(e) => e.preventDefault()}
            >
<div className="route-cafe-image-wrapper">
  <img
    src={cafe.images?.[0]}
    alt={cafe.name}
    className="route-cafe-image"
  />

  {cafe.imageCredit && (
    <span className="cafe-image-credit">
      {cafe.imageCredit}
    </span>
  )}
</div>

              <div className="route-cafe-info">
                <h4>{cafe.name}</h4>
                <p>{cafe.description}</p>

                <button
                  className="route-remove-btn"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => removeCafeFromRoute(cafe.id)}
                >
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="route-empty">
          スポットが選択されていません。
        </p>
      )}
    </div>
  );
})}

    <button
      className="search-submit"
      onClick={() => setShowRouteProposal(false)}
    >
      スポット選択に戻る
    </button>
  </>

) : !showMoodSelection ? (
    <>
      <h2>今日はどこに行きたい？</h2>

      <div className="suggest-start-buttons">
<button
  className="suggest-start-btn no-place"
  onClick={() => setShowMoodSelection(true)}
>
  行きたい場所なし
</button>

<button
  className="suggest-start-btn has-place"
  onClick={handleSavedCafeSearch}
>
  行きたい場所あり
</button>
      </div>
    </>

  ) : !showSuggestions ? (

    /* 今日の気分を選ぶ画面 */
    <>
      <h2>今日の気分は？</h2>
      <p>今の気分に合わせてスポットを探してみよう！</p>

      <div className="mood-list">
        {moods.map((mood) => (
          <label
            key={mood.value}
            className={`mood-card ${
              selectedMoods.includes(mood.value) ? "selected" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={selectedMoods.includes(mood.value)}
              onChange={() => toggleMood(mood.value)}
            />
            <span className="mood-icon">{mood.icon}</span>
            <span className="mood-label">{mood.label}</span>
          </label>
        ))}
      </div>

      <button
        className="search-submit"
        onClick={handleMoodSearch}
        disabled={selectedMoods.length === 0}
      >
        この気分で探す
      </button>

      <button
        className="search-submit"
        onClick={() => setShowMoodSelection(false)}
      >
        戻る
      </button>
    </>

  ) : (


<>
<h2>
  {suggestionMode === "saved"
    ? "保存したスポット"
    : "おすすめスポット"}
</h2>

{categoryGroups.length > 0 ? (
  <div className="suggest-category-groups">
    {categoryGroups.map((group) => (
      <div key={group.value} className="suggest-category-section">

        {/* カテゴリー見出し */}
        <h3 className="suggest-category-title">
          {group.label}
        </h3>

        {/* スポット一覧 */}
        <div className="suggest-cafe-grid">
          {group.cafes.map((cafe) => (
            <div
              key={cafe.id}
              className={`suggest-cafe-card ${
                selectedCafeTimes[cafe.id]?.length > 0
                  ? "selected"
                  : ""
              }`}
            >
              {/* 時間帯チェック */}
              <div className="suggest-cafe-times">
                {["朝", "昼", "夜"].map((time) => (
                  <label key={time} className="suggest-time-item">
                    <input
                      type="checkbox"
                      checked={(selectedCafeTimes[cafe.id] || []).includes(time)}
                      onChange={() => toggleCafeTime(cafe.id, time)}
                    />
                    <span>{time}</span>
                  </label>
                ))}
              </div>

{/* 写真 */}
<div className="suggest-cafe-image-wrapper">
  <img
    src={cafe.images?.[0]}
    alt={cafe.name}
    className="suggest-cafe-image"
  />

  {cafe.imageCredit && (
    <span className="cafe-image-credit">
      {cafe.imageCredit}
    </span>
  )}
</div>

              {/* スポット情報 */}
              <div className="suggest-cafe-info">
                <h3 className={
                  cafe.name.length > 12
                  ? "long-name"
                  : cafe.name.length > 8
                  ? "middle-name"
                  : ""
                   }>
                 {cafe.name}
               </h3>
                <p>{cafe.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    ))}
  </div>
) : (
  <p>おすすめスポットが見つからなかったよ。</p>
)}

<button
  className="search-submit"
  onClick={() => {
    if (suggestionMode === "saved") {
      setShowSuggestions(false);
      setShowMoodSelection(false);
    } else {
      setShowSuggestions(false);
    }

    setSelectedCafeTimes({});
    setRouteOrders({});
  }}
>
  {suggestionMode === "saved"
    ? "最初に戻る"
    : "気分を選び直す"}
</button>

<button
  className="search-submit"
  onClick={handleConfirmRoute}
  disabled={
    !Object.values(selectedCafeTimes).some(
      (times) => times.length > 0
    )
  }
>
  確定
</button>
</>
  )}
</div>
)}

</div>
</div>
);
}

export default Search;
