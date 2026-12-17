
import { Sheet } from "react-modal-sheet";
import { useState, useEffect } from "react";
import "./BottomSheet.css";

import { FiHeart } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { ImCheckmark } from "react-icons/im";
import { ImCheckmark2 } from "react-icons/im";

function BottomSheet({
  open,
  setOpen,
  selectedCafe,
  snapIndex,
  setSnapIndex,
  setSelectedCafe,
}) {
  const [saved, setSaved] = useState(false);
  const [visited, setVisited] = useState(false);

  // カフェを選択したとき、保存状態を確認
  useEffect(() => {
    if (!selectedCafe) {
      setSaved(false);
      setVisited(false);
      return;
    }

    const savedCafes =
      JSON.parse(localStorage.getItem("savedCafes")) || [];

    const alreadySaved = savedCafes.some(
      (cafe) => cafe.id === selectedCafe.id
    );

    setSaved(alreadySaved);

    const visitedCafes =
      JSON.parse(localStorage.getItem("visitedCafes")) || [];

    const alreadyVisited = visitedCafes.some(
      (cafe) => cafe.id === selectedCafe.id
    );

    setVisited(alreadyVisited);

  }, [selectedCafe]);

  // ❤️ お気に入りボタン
  const handleSave = () => {
    if (!selectedCafe) return;

    const savedCafes =
      JSON.parse(localStorage.getItem("savedCafes")) || [];

    const alreadySaved = savedCafes.some(
      (cafe) => cafe.id === selectedCafe.id
    );

    if (alreadySaved) {
      const newSavedCafes = savedCafes.filter(
        (cafe) => cafe.id !== selectedCafe.id
      );

      localStorage.setItem(
        "savedCafes",
        JSON.stringify(newSavedCafes)
      );

      setSaved(false);

    } else {
      savedCafes.push(selectedCafe);

      localStorage.setItem(
        "savedCafes",
        JSON.stringify(savedCafes)
      );

      setSaved(true);
    }
  };

  // 📍 行ったところボタン
  const handleVisited = () => {
    if (!selectedCafe) return;

    const visitedCafes =
      JSON.parse(localStorage.getItem("visitedCafes")) || [];

    const alreadyVisited = visitedCafes.some(
      (cafe) => cafe.id === selectedCafe.id
    );

    if (alreadyVisited) {
      const newVisitedCafes = visitedCafes.filter(
        (cafe) => cafe.id !== selectedCafe.id
      );

      localStorage.setItem(
        "visitedCafes",
        JSON.stringify(newVisitedCafes)
      );

      setVisited(false);

    } else {
      visitedCafes.push(selectedCafe);

      localStorage.setItem(
        "visitedCafes",
        JSON.stringify(visitedCafes)
      );

      setVisited(true);
    }
  };

  const images = Array.isArray(selectedCafe?.images)
    && selectedCafe.images.length > 0
      ? selectedCafe.images
      : selectedCafe?.image
        ? [selectedCafe.image]
        : [];

  return (
    <Sheet
      isOpen={open}
        onClose={() => {
        setOpen(false);
        setSelectedCafe(null);
      }}
      snapPoints={[0, 0.12, 0.45, 0.8, 1]}
      initialSnap={2}
      snap={snapIndex}
      onSnap={setSnapIndex}
    >
      <Sheet.Container>

        <Sheet.Header />

        <Sheet.Content>

          {selectedCafe ? (
            <div style={{ padding: "20px" }}>

              {/* 写真とスポット情報 */}
              <div
                style={{
                  display: "flex",
                  gap: "15px",
                  alignItems: "flex-start",
                }}
              >

                {/* 左側：写真 */}
                <div
                  className="cafe-image-list"
                  style={{
                    display: "flex",
                    gap: "10px",
                    overflowX: "auto",
                    overflowY: "hidden",
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                    width: "42%",
                    flex: "0 0 42%",
                  }}
                >
                  {images.map((image, index) => {
                    const imagePath = image.startsWith("/")
                      ? image
                      : `/${image}`;

                    return (
                      <img
                        className="cafe-image"
                        key={`${selectedCafe.id}-${index}`}
                        src={imagePath}
                        alt={`${selectedCafe.name}の写真${index + 1}`}
                        style={{
                          flex: "0 0 100%",
                          width: "100%",
                          minWidth: 0,
                          height: "220px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          scrollSnapAlign: "start",
                        }}
                      />
                    );
                  })}
                </div>

                {/* 右側：スポット情報 */}
                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >

                  {/* スポット名 */}
                  <h2
                    style={{
                      margin: "0 0 12px",
                      textAlign: "center",
                    }}
                  >
                    {selectedCafe.name}
                  </h2>

                  {/* description */}
                  <p
                    style={{
                      margin: "0 0 15px",
                      width: "100%",
                    }}
                  >
                    {selectedCafe.description}
                  </p>

                  {/* お気に入り・行ったところ */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "20px",
                      width: "100%",
                    }}
                  >

                    {/* ❤️ お気に入り */}
                    <button
                      onClick={handleSave}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "28px",
                        color: saved ? "red" : "gray",
                      }}
                    >
                      {saved ? <FaHeart /> : <FiHeart />}
                    </button>

                    {/* 📍 行ったところ */}
                    <button
                      onClick={handleVisited}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "28px",
                        color: visited ? "green" : "gray",
                      }}
                    >
                      {visited ? <ImCheckmark /> : <ImCheckmark2 />}
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ) : null}

        </Sheet.Content>

      </Sheet.Container>

      <Sheet.Backdrop />

    </Sheet>
  );
}

export default BottomSheet;
