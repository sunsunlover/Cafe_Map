import { useState, useEffect, useRef } from "react";
import "./Memory.css";

function Memory() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentDate.getFullYear());

  // 日付ごとの思い出
  const [memories, setMemories] = useState(() => {
    const saved = localStorage.getItem("memories");
    return saved ? JSON.parse(saved) : {};
  });

  const circleContainerRef = useRef(null);
  const circleRefs = useRef([]);

  // 自動移動中かどうか
  const isProgrammaticScroll = useRef(false);

  // カレンダーから選択されたときだけ中央移動
  const shouldCenterRef = useRef(true);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  // カレンダーの日付
  const calendarDays = [];

  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  for (let i = 1; i <= lastDate; i++) {
    calendarDays.push(i);
  }

  while (calendarDays.length < 35) {
    calendarDays.push(null);
  }

  // 選択中の日付をキーにする
const selectedDay = selectedDate.getDate();

const dateKey = `${selectedDate.getFullYear()}-${String(
  selectedDate.getMonth() + 1
).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`;

  // 選択した日の思い出
  const selectedMemory = memories[dateKey] || {
    comment: "",
    photos: [],
  };

// 思い出が登録されている日付か判定
const hasMemory = (day) => {
  const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const memory = memories[key];

  if (!memory) return false;

  return (
    memory.comment?.trim() !== "" ||
    memory.photos?.length > 0
  );
};

// 年月を変更する関数
const changeMonth = (year, month) => {
  const newDate = new Date(year, month, 1);

  setCurrentDate(newDate);
  setSelectedDate(newDate);

  shouldCenterRef.current = true;
};



  // 日付を選択する関数
  const selectDate = (day) => {
    if (!day) return;

    const newDate = new Date(year, month, day);

    // カレンダーから選んだので中央移動する
    shouldCenterRef.current = true;

    setSelectedDate(newDate);
  };

  // 感想を保存
  const saveComment = (comment) => {
    setMemories((prev) => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        comment,
        photos: prev[dateKey]?.photos || [],
      },
    }));
  };

  // 写真を保存
  const addPhoto = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("画像ファイルを選択してね");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setMemories((prev) => ({
        ...prev,
        [dateKey]: {
          ...prev[dateKey],
          comment: prev[dateKey]?.comment || "",
          photos: [
            ...(prev[dateKey]?.photos || []),
            reader.result,
          ],
        },
      }));
    };

    reader.readAsDataURL(file);
  };

  // 写真を削除
  const deletePhoto = (index) => {
    setMemories((prev) => ({
      ...prev,
      [dateKey]: {
        ...prev[dateKey],
        comment: prev[dateKey]?.comment || "",
        photos: (prev[dateKey]?.photos || []).filter(
          (_, i) => i !== index
        ),
      },
    }));
  };

  // localStorageに保存
  useEffect(() => {
    localStorage.setItem("memories", JSON.stringify(memories));
  }, [memories]);

  // 選択した日付のサークルを中央に移動
  useEffect(() => {
    if (!shouldCenterRef.current) return;

    shouldCenterRef.current = false;

    const selectedIndex = selectedDate.getDate() - 1;
    const selectedCircle = circleRefs.current[selectedIndex];
    const container = circleContainerRef.current;

    if (selectedCircle && container) {
      isProgrammaticScroll.current = true;

      const circleCenter =
        selectedCircle.offsetLeft +
        selectedCircle.offsetWidth / 2;

      const containerCenter =
        container.clientWidth / 2;

      container.scrollTo({
        left: circleCenter - containerCenter,
        behavior: "smooth",
      });

      // 自動スクロール終了後に解除
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 600);
    }
  }, [selectedDate]);

  // 日付サークルのスワイプ
  const handleCircleScroll = () => {
    const container = circleContainerRef.current;

    if (!container) return;

    // 自動移動中は無視
    if (isProgrammaticScroll.current) return;

    const containerCenter =
      container.scrollLeft + container.clientWidth / 2;

    let closestIndex = 0;
    let closestDistance = Infinity;

    circleRefs.current.forEach((circle, index) => {
      if (!circle) return;

      const circleCenter =
        circle.offsetLeft + circle.offsetWidth / 2;

      const distance = Math.abs(
        containerCenter - circleCenter
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    const day = closestIndex + 1;

    setSelectedDate((prev) => {
      if (prev.getDate() === day) {
        return prev;
      }

      // スワイプによる変更なので自動中央移動しない
      shouldCenterRef.current = false;

return new Date(
  selectedDate.getFullYear(),
  selectedDate.getMonth(),
  day
);
    });
  };

  return (
    <div className="memory-container">

      {/* ================= カレンダー ================= */}
      <div className="memory-calendar">

<div className="calendar-title">
  <button
    className="month-change-btn"
    onClick={() => changeMonth(year, month - 1)}
  >
    〈
  </button>

  <span onClick={() => {
    setPickerYear(year);
    setShowMonthPicker(true);
  }}>
    {year}年{month + 1}月
  </span>

  <button
    className="month-change-btn"
    onClick={() => changeMonth(year, month + 1)}
  >
    〉
  </button>
</div>

{showMonthPicker && (
  <div className="month-picker">

    <div className="month-picker-header">
      <button onClick={() => setPickerYear(prev => prev - 1)}>
        〈
      </button>

      <span>{pickerYear}年</span>

      <button onClick={() => setPickerYear(prev => prev + 1)}>
        〉
      </button>
    </div>

    <div className="month-picker-grid">
      {Array.from({ length: 12 }, (_, index) => (
        <button
          key={index}
          className={
            year === pickerYear && month === index
              ? "month-picker-selected"
              : ""
          }
          onClick={() => {
            changeMonth(pickerYear, index);
            setShowMonthPicker(false);
          }}
        >
          {index + 1}月
        </button>
      ))}
    </div>

    <button
      className="month-picker-close"
      onClick={() => setShowMonthPicker(false)}
    >
      閉じる
    </button>

  </div>
)}

        {/* 曜日 */}
        <div className="calendar-week">
          {["日", "月", "火", "水", "木", "金", "土"].map(
            (day, index) => (
              <div
                key={day}
                className={`calendar-day-name day-${index}`}
              >
                {day}
              </div>
            )
          )}
        </div>

        {/* 日付 */}
        <div className="calendar-grid">
          {calendarDays.map((day, index) => {
            const weekday = index % 7;

            const isSelected =
              day === selectedDay && day !== null;

            return (
              <div
                key={index}
                className={`
                  calendar-cell
                  day-${weekday}
                  ${isSelected ? "selected-date" : ""}
                `}
                onClick={() => selectDate(day)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>


      {/* ================= 日付サークル ================= */}
      <div
        className="memory-circle-container"
        ref={circleContainerRef}
        onScroll={handleCircleScroll}
      >
        <div className="memory-circle-list">
          {Array.from(
            { length: lastDate },
            (_, index) => index + 1
          ).map((day) => {
            const isSelected = day === selectedDay;

            return (
              <div
                key={day}
                ref={(el) => {
                  circleRefs.current[day - 1] = el;
                }}
              className={`
               memory-circle
                ${isSelected ? "selected-circle" : ""}
                ${hasMemory(day) ? "has-memory" : ""}
              `}
                onClick={() => selectDate(day)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>


      {/* ================= 思い出の吹き出し ================= */}
      <div className="memory-bubble">

        {/* タイトル */}
        <div className="memory-bubble-title">
          {month + 1}月{selectedDay}日の思い出
        </div>

        <div className="memory-bubble-content">

          {/* 左側：写真 */}
          <div className="memory-photo-section">

            {/* 写真追加 */}
            <label className="memory-photo-add">
              ＋ 写真を追加

              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  Array.from(e.target.files).forEach(addPhoto);
                  e.target.value = "";
                }}
              />
            </label>

            {/* 写真一覧 */}
            <div className="memory-photo-list">
              {selectedMemory.photos.map((photo, index) => (
                <div
                  className="memory-photo-item"
                  key={index}
                >
                  <img
                    src={photo}
                    alt={`${selectedDay}日の思い出`}
                  />

                  {/* 写真削除 */}
                  <button
                    className="memory-photo-delete"
                    onClick={() => deletePhoto(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

          </div>


          {/* 右側：感想 */}
          <div className="memory-comment-section">

            <div className="memory-comment-label">
              今日の感想
            </div>

<textarea
  className="memory-comment"
  placeholder="今日の出来事や感想を書いてね..."
  value={selectedMemory.comment}
  onChange={(e) => saveComment(e.target.value)}
  onTouchStart={(e) => e.stopPropagation()}
  onTouchMove={(e) => e.stopPropagation()}
  onClick={(e) => e.stopPropagation()}
/>

          </div>

        </div>
      </div>

    </div>
  );
}

export default Memory;