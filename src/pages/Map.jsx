import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";

import BottomSheet from "../components/BottomSheet";
import L from "leaflet";
import { renderToStaticMarkup } from "react-dom/server";

import {
  FaCoffee
} from "react-icons/fa";

import{ BsForkKnife, BsTree} from "react-icons/bs";

import { LuCroissant } from "react-icons/lu";

import { PiBank, PiMountainsFill, PiCoffeeBold } from "react-icons/pi";

import { SlCup } from "react-icons/sl";

import { GoCloud } from "react-icons/go";

import { cafes } from "../data/cafesinformation";

import { GiNoodles } from "react-icons/gi";

import { LuFerrisWheel } from "react-icons/lu";

import './cafehome.css';

function MapClickHandler({ setSelectedCafe, setSheetOpen }) {
  useMapEvents({
    click() {
      setSelectedCafe(null);
      setSheetOpen(false);
    },
  });

  return null;
}

// ズームレベルを取得
function ZoomHandler({ setZoomLevel }) {
  useMapEvents({
    zoomend(e) {
      setZoomLevel(e.target.getZoom());
    },
  });

  return null;
}

function Map() {

  const location = useLocation();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedCafe, setSelectedCafe] = useState(null);
  const [snapIndex, setSnapIndex] = useState(2);
  const [zoomLevel, setZoomLevel] = useState(13);

  const [selectedSuggestionIds, setSelectedSuggestionIds] = useState([]);

  // ピンの表示・非表示
const [showPins, setShowPins] = useState(true);


const createCafeIcon = (category, selected, zoom) => {
  const iconMap = {
    cafe: FaCoffee,
    kissa: SlCup,
    bakery: LuCroissant,
    nature: BsTree,
    museum: PiBank,
    restaurant: BsForkKnife,
    noodle: GiNoodles,
    view: PiMountainsFill,
    amusement: LuFerrisWheel,

  };

  const Icon = iconMap[category] || GoCloud; //カテゴリ―にないもの用のアイコン//

  // ズームに合わせて大きさを変更
const size = Math.max(
  18,
  Math.min(38, 38 - Math.max(0, 13 - zoom) * 3)
);

  return L.divIcon({
    html: renderToStaticMarkup(
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          borderRadius: "50%",
          backgroundColor: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
          border: "1px solid #eeeeee",
          boxSizing: "border-box",
        }}
      >
        <Icon
          style={{
            color: selected ? "red" : "black",
            fontSize: `${size * 0.52}px`,
          }}
        />
      </div>
    ),
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

const searchFilters = location.state?.searchFilters;

// 選ばれた気分
const suggestMoods = location.state?.suggestMoods || [];

// 気分ごとのおすすめカテゴリー
const moodCategoryMap = {
  relax: ["cafe", "kissa", "coffee"],
  sweets: ["cafe", "bakery"],
  nature: ["nature"],
  photo: ["nature", "museum", "view"],
};

// 選ばれた気分に対応するカテゴリーをまとめる
const suggestCategories = [
  ...new Set(
    suggestMoods.flatMap(
      (mood) => moodCategoryMap[mood] || []
    )
  ),
];

// おすすめスポット
const suggestedCafes = cafes.filter((cafe) =>
  suggestCategories.includes(cafe.category)
);

// 提案モードかどうか
const isSuggestMode = suggestMoods.length > 0;

// 地図に表示するスポット
const filteredCafes = isSuggestMode
  ? suggestedCafes
  : cafes.filter((cafe) => {
      const categoryMatch =
        !searchFilters?.categories?.length ||
        searchFilters.categories.includes(cafe.category);

      const areaMatch =
        !searchFilters?.areas?.length ||
        searchFilters.areas.includes(cafe.area);

      return categoryMatch && areaMatch;
    });

// おすすめスポットの選択・解除
const toggleSuggestion = (id) => {
  setSelectedSuggestionIds((prev) =>
    prev.includes(id)
      ? prev.filter((item) => item !== id)
      : [...prev, id]
  );
};

  useEffect(() => {
    const cafeId = location.state?.cafeId;

    if (cafeId) {
      const cafe = cafes.find(
        (cafe) => cafe.id === cafeId
      );

      if (cafe) {
        setSelectedCafe(cafe);
        setSheetOpen(true);
      }
    }
  }, [location.state]);

    return (
      <div className="container">

{isSuggestMode && (
  <div className="suggest-result-panel">
    <h3>おすすめスポット</h3>
    <p>行ってみたい場所を選んでね！</p>

    {suggestedCafes.map((cafe) => (
      <label key={cafe.id} className="suggest-result-item">
        <input
          type="checkbox"
          checked={selectedSuggestionIds.includes(cafe.id)}
          onChange={() => toggleSuggestion(cafe.id)}
        />

        <span>{cafe.name}</span>
        <small>{cafe.area}</small>
      </label>
    ))}

    <p className="suggest-selected-count">
      {selectedSuggestionIds.length}件選択中
    </p>
  </div>
)}

        <MapContainer
          center={[35.681236, 139.767125]}
          zoom={zoomLevel}
          style={{ height: "100vh", width: "100%" }}
        >

          <MapClickHandler
  setSelectedCafe={setSelectedCafe}
  setSheetOpen={setSheetOpen}
/>

          <ZoomHandler setZoomLevel={setZoomLevel} /> 

          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://tile.openstreetmap.jp/{z}/{x}/{y}.png"
          />

          

{showPins && filteredCafes.map((cafe) => (
  <Marker
    key={cafe.id}
    position={cafe.position}
icon={createCafeIcon(
  cafe.category,
  selectedCafe?.id === cafe.id,
  zoomLevel
)}
    eventHandlers={{
      click: () => {
        setSelectedCafe(cafe);
        setSheetOpen(true);
      },
    }}
  />
))}
          

      </MapContainer>

      <button
  className="pin-toggle-btn"
  onClick={() => setShowPins(prev => !prev)}
>
  {showPins ? "ピンを非表示" : "ピンを表示"}
</button>
      
      <BottomSheet
        open={sheetOpen}
        setOpen={setSheetOpen}
        selectedCafe={selectedCafe}
        snapIndex={snapIndex}
        setSnapIndex={setSnapIndex}
        setSelectedCafe={setSelectedCafe}
     />

     {!sheetOpen && (
       <button
         className="open-sheet-btn"
         onClick={() => setSheetOpen(true)}
       >
        <div className="handle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>
     )}

    </div>
  );
}

export default Map;