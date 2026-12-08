
import { useState } from "react";
import './Search.css';

function Search() {
  const [activeTab, setActiveTab] = useState("search");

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

      {/* 画面の内容 */}
      <div className="search-content">
        {activeTab === "search" ? (
          <div>
            <h2>検索</h2>
            {/* ここに検索画面を作る */}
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
