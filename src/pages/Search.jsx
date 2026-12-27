import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { cafes } from "../data/cafesinformation";
import "./Search.css";

function Search() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeTab, setActiveTab] = useState("search");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [draggingCafeTime, setDraggingCafeTime] = useState(null);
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
const [routeItems, setRouteItems] = useState({
  朝: [],
  昼: [],
  夜: [],
});
const [dropTarget, setDropTarget] = useState(null);

const longPressTimer = useRef(null);
const dragStartPosition = useRef(null);

// 検索・提案ボタンを押したときに初期状態へ戻す
useEffect(() => {
  if (!location.state?.resetSearch) return;

  setActiveTab("search");
  setSelectedCategories([]);
  setSelectedAreas([]);
  setSelectedMoods([]);
  setShowSuggestions(false);
  setShowMoodSelection(false);
  setSelectedSuggestionIds([]);
  setSelectedCafeTimes({});
  setShowRouteProposal(false);
  setSuggestionMode("mood");

  setRouteItems({
    朝: [],
    昼: [],
    夜: [],
  });

  setDraggingCafeId(null);
  setDraggingCafeTime(null);
  setDropTarget(null);

  clearTimeout(longPressTimer.current);
  dragStartPosition.current = null;

}, [location.key]);

  const categories = [
    { label: "カフェ", value: "cafe" },
    { label: "喫茶店", value: "kissa" },
    { label: "コーヒー", value: "coffee" },
    { label: "ベーカリー", value: "bakery" },
    { label: "レストラン", value: "restaurant" },
    { label: "ラーメン", value: "noodle" },
    { label: "自然", value: "nature" },
    { label: "博物館・美術館", value: "museum" },
    { label: "展望", value: "view" },
    { label: "アミューズメント", value: "amusement" },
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
          ...(currentCafe || {}),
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
  const initialItems = {
    朝: [],
    昼: [],
    夜: [],
  };

  ["朝", "昼", "夜"].forEach((time) => {
    initialItems[time] = displayCafes
      .filter((cafe) =>
        (selectedCafeTimes[cafe.id] || []).includes(time)
      )
      .map((cafe) => ({
        instanceId: `${cafe.id}-${time}`,
        cafeId: cafe.id,
      }));
  });

  setRouteItems(initialItems);
  setShowRouteProposal(true);
};

const removeCafeFromRoute = (instanceId) => {
  setRouteItems((prev) => {
    const updated = { ...prev };

    ["朝", "昼", "夜"].forEach((time) => {
      updated[time] = updated[time].filter(
        (item) => item.instanceId !== instanceId
      );
    });

    return updated;
  });
};

// 長押しでドラッグ開始
const handleDragStart = (cafeId, time, e) => {
  dragStartPosition.current = {
    x: e.clientX,
    y: e.clientY,
  };

  longPressTimer.current = setTimeout(() => {
    setDraggingCafeId(cafeId);
    setDraggingCafeTime(time);
  }, 450);
};

// ドラッグ開始前に大きく動いたらキャンセル
const handleDragMoveBeforeStart = (e) => {
  if (!dragStartPosition.current || draggingCafeId !== null) return;

  const dx = Math.abs(e.clientX - dragStartPosition.current.x);
  const dy = Math.abs(e.clientY - dragStartPosition.current.y);

  if (dx > 10 || dy > 10) {
    clearTimeout(longPressTimer.current);
  }
};

// 長押しキャンセル
const handleDragCancel = () => {
  clearTimeout(longPressTimer.current);
};

// ドラッグ中の移動先を取得
useEffect(() => {
  if (draggingCafeId === null) return;

  const handlePointerMove = (e) => {
    const element = document.elementFromPoint(e.clientX, e.clientY);
    const section = element?.closest("[data-route-time]");

    if (!section) {
      setDropTarget(null);
      return;
    }

    const targetTime = section.dataset.routeTime;
    const card = element.closest("[data-route-cafe-id]");

    if (!card) {
      setDropTarget({
        time: targetTime,
        cafeId: null,
        after: false,
      });
      return;
    }

    const targetId = card.dataset.routeCafeId;

    if (targetId === draggingCafeId) {
      setDropTarget(null);
      return;
    }

    const rect = card.getBoundingClientRect();

    setDropTarget({
      time: targetTime,
      cafeId: targetId,
      after: e.clientY > rect.top + rect.height / 2,
    });
  };

  const handlePointerUp = (e) => {
    const element = document.elementFromPoint(e.clientX, e.clientY);
    const section = element?.closest("[data-route-time]");

    if (section) {
      const targetTime = section.dataset.routeTime;
      const card = element.closest("[data-route-cafe-id]");

      const targetId = card
        ? card.dataset.routeCafeId
        : null;

      const rect = card?.getBoundingClientRect();

      const after = rect
        ? e.clientY > rect.top + rect.height / 2
        : false;

      // 自分自身のカードに戻した場合は何もしない
      if (targetId !== draggingCafeId) {
        setRouteItems((prev) => {
          const updated = {
            朝: [...prev.朝],
            昼: [...prev.昼],
            夜: [...prev.夜],
          };

          // 移動するカードを取り出す
          const sourceItems = updated[draggingCafeTime];

          const movingItem = sourceItems.find(
            (item) => item.instanceId === draggingCafeId
          );

          if (!movingItem) return prev;

          // 元の時間帯からカードを削除
          updated[draggingCafeTime] = sourceItems.filter(
            (item) => item.instanceId !== draggingCafeId
          );

          // 移動先の時間帯に挿入
          const targetItems = [...updated[targetTime]];

          let insertIndex = targetItems.length;

          if (targetId !== null) {
            const index = targetItems.findIndex(
              (item) => item.instanceId === targetId
            );

            if (index !== -1) {
              insertIndex = index + (after ? 1 : 0);
            }
          }

          targetItems.splice(insertIndex, 0, movingItem);

          updated[targetTime] = targetItems;

          return updated;
        });

        // 時間帯のチェック状態も更新
        if (draggingCafeTime !== targetTime) {
          setSelectedCafeTimes((prev) => {
            const currentTimes = prev[draggingCafeId.split("-")[0]] || [];

            return prev;
          });
        }
      }
    }

    setDraggingCafeId(null);
    setDraggingCafeTime(null);
    setDropTarget(null);
    dragStartPosition.current = null;
  };

  window.addEventListener("pointermove", handlePointerMove);
  window.addEventListener("pointerup", handlePointerUp);

  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerup", handlePointerUp);
  };
}, [draggingCafeId, draggingCafeTime]);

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
  const timeCafes = (routeItems[time] || [])
    .map((item) => {
      const cafe = displayCafes.find(
        (c) => String(c.id) === String(item.cafeId)
      );

      return cafe
        ? {
            ...cafe,
            instanceId: item.instanceId,
            cafeId: item.cafeId,
          }
        : null;
    })
    .filter(Boolean);

  return (
<div
  key={time}
  data-route-time={time}
  className={`route-time-section route-${time} ${
    draggingCafeId !== null && dropTarget?.time === time
      ? "drag-over"
      : ""
  }`}
>
      <h3>{time}</h3>

      {timeCafes.length > 0 ? (
        <div className="route-cafe-list">
          {timeCafes.map((cafe) => (
<div
  key={cafe.instanceId}
  data-route-cafe-id={cafe.instanceId}
className={`route-cafe-card ${
  draggingCafeId === cafe.instanceId &&
  draggingCafeTime === time
    ? "dragging"
    : ""
} ${
dropTarget?.cafeId === cafe.instanceId &&
dropTarget?.time === time
      ? "drop-target"
      : ""
  }`}
  onPointerDown={(e) => handleDragStart(cafe.instanceId, time, e)}
  onPointerMove={handleDragMoveBeforeStart}
  onPointerCancel={handleDragCancel}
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
                  onClick={() => removeCafeFromRoute(cafe.instanceId)}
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
