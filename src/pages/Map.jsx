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
    zoom(e) {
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

  // ピンの表示・非表示
const [showPins, setShowPins] = useState(true);


const createCafeIcon = (category, selected, zoom) => {
  const iconMap = {
    coffee: PiCoffeeBold,
    cafe: FaCoffee,
    kissa: SlCup,
    bakery: LuCroissant,
    nature: BsTree,
    museum: PiBank,
    restaurant: BsForkKnife,
    nightview: PiMountainsFill,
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

  const cafes = [
  ///ここから自然、博物館、夜景（仮）　エラー起きちゃうからとりあえずおいた
  {
    id: 20001,
    name: "新宿御苑",
    category: "nature",
    area: "新宿区",
    position: [35.686937, 139.709006],
    images:  ["/images/homerogo.png",],
    description: "自然",
  },

  {
    id: 20002,
    name: "東京国立博物館",
    category: "museum",
    area: "台東区",
    position: [35.718944, 139.776489],
    images:  ["/images/homerogo.png",],
    description: "博物館",
  },

  {
    id: 20003,
    name: "東京スカイツリー",
    category: "nightview",
    area: "墨田区",
    position: [35.710082, 139.810754],
    images:  ["/images/homerogo.png",],
    description: "夜景",
  },

  
  ///ここまで自然、博物館、夜景（仮）

  ///ここから足立区  

  {
    id: 1,
    name: "Takuru cafe",
    category: "cafe",
    area: "足立区",
    position: [35.74657679970388, 139.80116339404577],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 2,
    name: "日本茶喫茶 KiKi北千住",
    category: "cafe",
    area: "足立区",
    position: [35.74461828414724, 139.804045147145],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 3,
    name: "BUoY Cafe & Bar",
    category: "cafe",
    area: "足立区",
    position: [35.74349828160191, 139.80219025866762],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 4,
    name: "Mills Coffee",
    category: "cafe",
    area: "足立区",
    position: [35.74153470192527535,139.7986937417006],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 

  {
    id: 5,
    name: "きつね堂",
    category: "cafe",
    area: "足立区",
    position: [35.764752566817386, 139.80521162178653],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 6,
    name: "Ogiso cafe",
    category: "cafe",
    area: "足立区",
    position: [35.76808156956642, 139.77293785081744],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶店",
  }, 
  {
    id: 7,
    name: "パンいつぞ",
    category: "bakery",
    area: "足立区",
    position: [35.78122377652729, 139.7737212319573],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },    
  {
    id: 8,
    name: "カフェ・サンクチュアリ",
    category: "cafe",
    area: "足立区",
    position: [35.781699506722006, 139.78897276345475],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },    
  {
    id: 9,
    name: "縁側カフェ（昭和の家）",
    category: "cafe",
    area: "足立区",
    position: [35.800175720686006, 139.7982984623274],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  
  ///ここまで足立区

  ///ここから墨田区

  {
    id: 51,
    name: "ROCA Coffee Rosters",
    category: "coffee",
    area: "墨田区",
    position: [35.71736501267831,139.81575338322745],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 52,
    name: "haydEn",
    category: "coffee",
    area: "墨田区",
    position: [35.71225524221233, 139.80943909370612],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 53,
    name: "むうや",
    category: "bakery",
    area: "墨田区",
    position: [35.71098178813709, 139.80401030817305],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },
  {
    id: 54,
    name: "Mr.Bakeman Bake&coffee",
    category: "coffee",
    area: "墨田区",
    position: [35.708827441907374, 139.81498600082057],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 55,
    name: "PERK SHOP COFFEE & PLANTS",
    category: "coffee",
    area: "墨田区",
    position: [35.70838351263704, 139.81147217909455],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 56,
    name: "el coffee",
    category: "cafe",
    area: "墨田区",
    position: [35.70451056457074, 139.81472930371817],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 57,
    name: "Japanese milk tea & vegan scone 「And Tei」",
    category: "cafe",
    area: "墨田区",
    position: [35.70201399460244, 139.81803018048376],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 58,
    name: "私立珈琲小学校 Coffee Elementary School",
    category: "coffee",
    area: "墨田区",
    position: [35.6977021933204, 139.81799167028916],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 59,
    name: "Dessert lab",
    category: "cafe",
    area: "墨田区",
    position: [35.69800214954656, 139.81184055830968],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 60,
    name: "Shanty",
    category: "coffee",
    area: "足立区",
    position: [35.74825802362632, 139.8019848837611835],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 61,
    name: "morning vegan waffle & coffee 「mute」",
    category: "coffee",
    area: "墨田区",
    position: [35.694593336425335, 139.80767325462918],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 62,
    name: "SINGLE O RYOGOKU ROASTWORKS/CAFE",
    category: "cafe",
    area: "墨田区",
    position: [35.69798603318385, 139.8032566070799],
    images:  ["/images/homerogo.png",],
    description: "コーヒー焙煎所",
  },
  {
    id: 63,
    name: "MMC",
    category: "coffee",
    area: "墨田区",
    position: [35.69700278558489, 139.8026526640665],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 64,
    name: "CHILL OUT COFFEE &...RECORDS",
    category: "coffee",
    area: "墨田区",
    position: [35.69486900976421, 139.8007249945142],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 65,
    name: "o2 COFFEE CLUB",
    category: "coffee",
    area: "墨田区",
    position: [35.69383102052366, 139.7968169106943],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },
  {
    id: 66,
    name: "Marked",
    category: "bakery",
    area: "墨田区",
    position: [35.7021864021552, 139.79623151516685],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },
  {
    id: 67,
    name: "Leaves Coffee Roasters",
    category: "cafe",
    area: "墨田区",
    position: [35.702708355664285, 139.7978320352652],
    images:  ["/images/homerogo.png",],
    description: "コーヒー焙煎所",
  },
  {
    id: 68,
    name: "safn° サフン",
    category: "cafe",
    area: "墨田区",
    position: [35.70487272090671, 139.80011256860243],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 69,
    name: "I'll",
    category: "coffee",
    area: "墨田区",
    position: [35.70552861671571, 139.79719140574178],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },

    ///ここまで墨田区

    ///ここから江東区

  {
    id: 100,
    name: "喫茶 東京郊外",
    category: "cafe",
    area: "江東区",
    position: [35.700886194635196, 139.83416212858134],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 101,
    name: "chigaya morishita",
    category: "bakery",
    area: "江東区",
    position: [35.6876624140193, 139.80040744307772],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },
  {
    id: 102,
    name: "PARK STAND TOKYO 木場",
    category: "cafe",
    area: "江東区",
    position: [35.67616032235468, 139.80660391425874],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 103,
    name: "MONNAKA COFFEE",
    category: "coffee",
    area: "江東区",
    position: [35.67261107541043, 139.79558138820028],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 104,
    name: "ブルーボトルコーヒー 豊洲パークカフェ",
    category: "coffee",
    area: "江東区",
    position: [35.65363949467704, 139.79331238716418],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },                        
  {
    id: 105,
    name: "soko station 146",
    category: "cafe",
    area: "江東区",
    position: [35.64410658946624, 139.82438291142014],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 106,
    name: "LONGBOARD CAFÉ",
    category: "cafe",
    area: "江東区",
    position: [35.6275556840388, 139.77253749420356],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  
    ///ここまで江東区

    ///ここから葛飾区

  {
    id: 150,
    name: "TAWKS",
    category: "coffee",
    area: "葛飾区",
    position: [35.76364206526425, 139.83966633006796],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },  
  {
    id: 151,
    name: "カフェ こぼれび",
    category: "cafe",
    area: "葛飾区",
    position: [35.764815980847885, 139.84875656815976],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 152,
    name: "GURA",
    category: "restaurant",
    area: "葛飾区",
    position: [35.76841951710792, 139.86806283913657],
    images:  ["/images/homerogo.png",],
    description: "レストラン",
  },  
  {
    id: 153,
    name: "アオトコーヒー",
    category: "cafe",
    area: "葛飾区",
    position: [35.75323398879645, 139.8513672636453],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  

    ///ここまで葛飾区

    ///ここから江戸川区

  {
    id: 200,
    name: "coffee house takizawake",
    category: "coffee",
    area: "江戸川区",
    position: [35.74341182588929, 139.8900643582228],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },  

    ///ここまで江戸川区 


    ///ここから北区  


  {
    id: 250,
    name: "喫茶 深海",
    category: "cafe",
    area: "北区",
    position: [35.76279104278823, 139.72024361161914],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 251,
    name: "New Again Espresso",
    category: "cafe",
    area: "北区",
    position: [35.76130080626927, 139.7179159564252],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },   
  {
    id: 252,
    name: "Granary’s Coffee",
    category: "cafe",
    area: "北区",
    position: [35.75692888501654, 139.73930380891574],
    images:  ["/images/homerogo.png",],
    description: "コーヒー焙煎所",
  }, 
  {
    id: 253,
    name: "ココフル",
    category: "cafe",
    area: "北区",
    position: [35.74348675647755, 139.7461624440663],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 

    ///ここまで北区

    ///ここから練馬区

  {
    id: 300,
    name: "かすたねっと",
    category: "kissa",
    area: "練馬区",
    position: [35.74130272298908, 139.65593270223067],
    images:  ["/images/homerogo.png",],
    description: "洋菓子店",
  }, 

    ///ここまで練馬区

    ///ここから豊島区

  {
    id: 350,
    name: "SUNNY DAYS pudding cafe",
    category: "cafe",
    area: "豊島区",
    position: [35.73309551964873, 139.70384877758937],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 351,
    name: "gelato pique cafe creperie ルミネ池袋店",
    category: "cafe",
    area: "豊島区",
    position: [35.72898572937235, 139.7092540657096],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 352,
    name: "lili",
    category: "cafe",
    area: "豊島区",
    position: [35.726421881324754, 139.71217393205464],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 353,
    name: "vitto.",
    category: "cafe",
    area: "豊島区",
    position: [35.72647366246738, 139.71807050978902],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 354,
    name: "iZ COFFEE ROASTER",
    category: "coffee",
    area: "豊島区",
    position: [35.73071466039908, 139.72448267822594],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  }, 
  {
    id: 355,
    name: "signe",
    category: "coffee",
    area: "豊島区",
    position: [35.738739375960385, 139.7461561743596],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  }, 
  {
    id: 356,
    name: "Moi mimi",
    category: "cafe",
    area: "豊島区",
    position: [35.73832791703761, 139.74853304676745],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 

  ///ここまで豊島区

  ///ここから文京区

  {
    id: 400,
    name: "八百コーヒー店",
    category: "coffee",
    area: "文京区",
    position: [35.72760931462276, 139.7456837592029],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  }, 
  {
    id: 401,
    name: "駒込カフェ",
    category: "cafe",
    area: "文京区",
    position: [35.726319229314704, 139.75566264967583],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 402,
    name: "CIBI TOKYO",
    category: "cafe",
    area: "文京区",
    position: [35.72517941179584, 139.764126387828],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 403,
    name: "HANARE COFFEE STUDIO",
    category: "cafe",
    area: "文京区",
    position: [35.719799836038796, 139.76287450490508],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 404,
    name: "COFFEE STAIN - 根津 -",
    category: "coffee",
    area: "文京区",
    position: [35.71777353487007, 139.764772038255],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  }, 
  {
    id: 405,
    name: "MATCHA&ESPRESSO MIYANO-YU",
    category: "cafe",
    area: "文京区",
    position: [35.71832802647161, 139.76522740551766],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 406,
    name: "trevo COFFEE&MEALS",
    category: "restaurant",
    area: "文京区",
    position: [35.70450973685989, 139.75626423763444],
    images:  ["/images/homerogo.png",],
    description: "ブランチ・レストラン",
  }, 


  ///ここまで文京区

  ///ここから板橋区

{
    id: 450,
    name: "Wa-CAFE -Matcha&Coffee-",
    category: "cafe",
    area: "板橋区",
    position: [35.74682465095454, 139.7164077598854],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  }, 

  ///ここまで板橋区

  ///ここから杉並区

  {
    id: 500,
    name: "nido",
    category: "coffee",
    area: "杉並区",
    position: [35.717486592845425, 139.58859416728404],
    images:  ["/images/homerogo.png",],
    description: "コーヒースタンド",
  },   
  {
    id: 501,
    name: "MELTIM TOKYO",
    category: "cafe",
    area: "杉並区",
    position: [35.70125274161524, 139.64752677631108],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 502,
    name: "NEYO KOENJI park side studio and coffee",
    category: "cafe",
    area: "杉並区",
    position: [35.70380326017269, 139.6519156252309],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 503,
    name: "RAD BROS CAFE",
    category: "cafe",
    area: "杉並区",
    position: [35.705682454145276, 139.6553533118214],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },       
  {
    id: 504,
    name: "Margaret house（マーガレット ハウス）",
    category: "cafe",
    area: "杉並区",
    position: [35.707988554917776, 139.64980293420103],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },   
  {
    id: 505,
    name: "dirty spoon",
    category: "cafe",
    area: "杉並区",
    position: [35.66768496663404, 139.6384739408805],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  
    ///ここまで杉並区

    ///ここから中野区  

  {
    id: 550,
    name: "ジュノス カフェ 高円寺店",
    category: "cafe",
    area: "中野区",
    position: [35.70937296936628, 139.65137504807714],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },   
  {
    id: 551,
    name: "algorithm (アルゴリズム)",
    category: "bakery",
    area: "中野区",
    position: [35.71445287607182, 139.6661341860655],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },   
  {
    id: 552,
    name: "Butter Coffee Stand",
    category: "coffee",
    area: "中野区",
    position: [35.7100803100654, 139.6646696923199],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  }, 
  {
    id: 553,
    name: "純喫茶ジンガロ",
    category: "cafe",
    area: "中野区",
    position: [35.70953862649058, 139.66579181018],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 554,
    name: "LOU",
    category: "coffee",
    area: "中野区",
    position: [35.7091716609905, 139.66653401982134],
    images:  ["/images/homerogo.png",],
    description: "コーヒーショップ・喫茶店",
  },   
  {
    id: 555,
    name: "cafe nom.",
    category: "cafe",
    area: "中野区",
    position: [35.7028874637743, 139.68545421859898],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  }, 

    ///ここまで中野区

    ///ここから世田谷区  
  {
    id: 600,
    name: "HEIM Coffee（ハイム）",
    category: "cafe",
    area: "世田谷区",
    position: [35.66654233159445, 139.64181313299053],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 601,
    name: "愛騒",
    category: "cafe",
    area: "世田谷区",
    position: [35.65691684548391, 139.64512238873408],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 602,
    name: "coen cafe&bar 月日",
    category: "cafe",
    area: "世田谷区",
    position: [35.66340868651867, 139.66532947984902],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 603,
    name: "ユージュアル",
    category: "cafe",
    area: "世田谷区",
    position: [35.66296047701528, 139.66636860236343],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 604,
    name: "サンデーブランチ 下北沢店",
    category: "cafe",
    area: "世田谷区",
    position: [35.66298464254926, 139.66679412768335],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 605,
    name: "OGAWA COFFEE LABORATORY 下北沢",
    category: "cafe",
    area: "世田谷区",
    position: [35.66333812176572, 139.66986417970637],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 606,
    name: "KISSA RAY",
    category: "cafe",
    area: "世田谷区",
    position: [35.66398785836966, 139.6697543529446],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 607,
    name: "レコードカフェレココ下北沢",
    category: "cafe",
    area: "世田谷区",
    position: [35.6618771049675, 139.66873762000145],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 608,
    name: "Et -THE CULTURAL COFFEEHOUSE-",
    category: "cafe",
    area: "世田谷区",
    position: [35.660140959098285, 139.66500556923063],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  }, 
  {
    id: 609,
    name: "TOGO SHIMOKITAZAWA",
    category: "cafe",
    area: "世田谷区",
    position: [35.65937725487706, 139.66446325814792],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },    
  {
    id: 610,
    name: "珈琲おーるど",
    category: "cafe",
    area: "世田谷区",
    position: [35.65963083335335, 139.66672572977433],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 611,
    name: "洋酒と珈琲 つむじ風 下北沢",
    category: "cafe",
    area: "世田谷区",
    position: [35.65918013159627, 139.66756005260868],
    images:  ["/images/homerogo.png",],
    description: "喫茶店",
  },
  {
    id: 612,
    name: "Pati coffee&plants",
    category: "cafe",
    area: "世田谷区",
    position: [35.65331208167317, 139.67208961556727],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 613,
    name: "nukumuku breadstore 三軒茶屋本店",
    category: "bakery",
    area: "世田谷区",
    position: [35.64968162109682, 139.6676220708273],
    images:  ["/images/homerogo.png",],
    description: "ベーカリー",
  },  
  {
    id: 614,
    name: "GUUUTARA COFFEE(ぐうたらこーひー)",
    category: "cafe",
    area: "世田谷区",
    position: [35.64806026137865, 139.66881913774645],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 615,
    name: "SOMEWHERE",
    category: "cafe",
    area: "世田谷区",
    position: [35.6464147932616, 139.67077930475267],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 616,
    name: "popo coffee&wine",
    category: "cafe",
    area: "世田谷区",
    position: [35.64470771023262, 139.67918707312342],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 617,
    name: "Sniite",
    category: "cafe",
    area: "世田谷区",
    position: [35.640941552858955, 139.68517223135936],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 618,
    name: "a-bridge",
    category: "cafe",
    area: "世田谷区",
    position: [35.64320501682607, 139.66983385199086],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 619,
    name: "MOON FACTORY COFFEE",
    category: "cafe",
    area: "世田谷区",
    position: [35.64267119616137, 139.668427504252],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 620,
    name: "POTERI BAKERY TOKYO",
    category: "cafe",
    area: "世田谷区",
    position: [35.642558246811944, 139.67043227714223],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 621,
    name: "SAMAA_",
    category: "cafe",
    area: "世田谷区",
    position: [35.63905495346564, 139.66832719876885],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 622,
    name: "DRIVING CREAM",
    category: "cafe",
    area: "世田谷区",
    position: [35.6398845590564, 139.66439651565304],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
  {
    id: 623,
    name: "Junction STAND Cafe Bar",
    category: "cafe",
    area: "世田谷区",
    position: [35.64214975047869, 139.66068995388915],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 624,
    name: "McQUEEN COFFEE SHOP",
    category: "cafe",
    area: "世田谷区",
    position: [35.643714226244356, 139.6551603020187],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 625,
    name: "喫茶 mammal",
    category: "cafe",
    area: "世田谷区",
    position: [35.643472055633126, 139.64945491826728],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 626,
    name: "butter baby",
    category: "cafe",
    area: "世田谷区",
    position: [35.64274706161752, 139.64757784242903],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },      

  {
    id: 627,
    name: "holiday cheese cake",
    category: "cafe",
    area: "世田谷区",
    position: [35.64313378706993, 139.64479461437074],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 628,
    name: "Raw Sugar Roast",
    category: "cafe",
    area: "世田谷区",
    position: [35.652672694010725, 139.637940884753],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 629,
    name: "OGAWA COFFEE LABORATORY 桜新町",
    category: "cafe",
    area: "世田谷区",
    position: [35.632921149406606, 139.64580087050314],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 630,
    name: "YELLOW KOMAZAWA KOEN",
    category: "cafe",
    area: "世田谷区",
    position: [35.6250189844479, 139.65558315141325],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 631,
    name: "Relief coffee stand",
    category: "cafe",
    area: "世田谷区",
    position: [35.59975042237825, 139.66976503392104],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 632,
    name: "PÂTISSERIE ASAKO IWAYANAGI",
    category: "cafe",
    area: "世田谷区",
    position: [35.60804978302706, 139.6501478044779],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 633,
    name: "VENUTS 用賀店",
    category: "cafe",
    area: "世田谷区",
    position: [35.628430776694195, 139.63603462247212],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 634,
    name: "チチカフェ",
    category: "cafe",
    area: "世田谷区",
    position: [35.608325759489425, 139.63051827235782],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 635,
    name: "Soul Tree",
    category: "cafe",
    area: "世田谷区",
    position: [35.6181816971721, 139.61801783693284],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },  
  {
    id: 636,
    name: "cafe imagine",
    category: "cafe",
    area: "世田谷区",
    position: [35.61664519390327, 139.6137907300458],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },

    ///ここまで世田谷区
    
    ///ここから目黒区   

{
    id: 650,
    name: "nie",
    category: "cafe",
    area: "目黒区",
    position: [35.65534976841954, 139.687050557729],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
{
    id: 651,
    name: "H.A.L. cafe",
    category: "cafe",
    area: "目黒区",
    position: [35.65396388959106, 139.68904524529063],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 652,
    name: "OVERDAY COFFEE",
    category: "cafe",
    area: "目黒区",
    position: [35.651757294288785, 139.69129160051668],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 653,
    name: "SCHOOL BUS COFFEE STOP NAKAMEGURO",
    category: "cafe",
    area: "目黒区",
    position: [35.65014872631927, 139.69083291865465],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 654,
    name: "ETOILE-CAKESHOP & CAFE/SNACK BAR-(エトワール)",
    category: "cafe",
    area: "目黒区",
    position: [35.65016834319694, 139.69123124764008],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 655,
    name: "Blue Entrance Kitchen 東京中目黒店",
    category: "restaurant",
    area: "目黒区",
    position: [35.64871668123846, 139.6919675527343],
    image: "/images/homerogo.png" ,
    description: "レストラン",
  },{
    id: 656,
    name: "マッシーフ",
    category: "cafe",
    area: "目黒区",
    position: [35.64964637431426, 139.687558866944],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 657,
    name: "UN LIVRE 池尻大橋",
    category: "cafe",
    area: "目黒区",
    position: [35.65053902086359, 139.686605436047],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 658,
    name: "dom",
    category: "cafe",
    area: "目黒区",
    position: [35.65055630208726, 139.6859514688792],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 659,
    name: "nova",
    category: "cafe",
    area: "目黒区",
    position: [35.65022887278424, 139.68534574316672],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
  {
    id: 660,
    name: "ビストロ アポロン TOKYO C.P 池尻大橋",
    category: "restaurant",
    area: "目黒区",
    position: [35.650264648598196, 139.68526355962416],
    image: "/images/homerogo.png" ,
    description: "レストラン",
  },{
    id: 661,
    name: "Pizzeria e Trattoria da ISA",
    category: "restaurant",
    area: "目黒区",
    position: [35.64808687592879, 139.6954581434173],
    image: "/images/homerogo.png" ,
    description: "レストラン",
  },{
    id: 662,
    name: "PIX -Coffee/Wine-",
    category: "cafe",
    area: "目黒区",
    position: [35.64804155865686, 139.6954141165168],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 663,
    name: "neel中目黒",
    category: "cafe",
    area: "目黒区",
    position: [35.6474008543308, 139.6954761470319],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 664,
    name: "flour+water 中目黒",
    category: "cafe",
    area: "目黒区",
    position: [35.64636520107533, 139.69675060246473],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 665,
    name: "SWELL COFFEE ROASTERS",
    category: "cafe",
    area: "目黒区",
    position: [35.646562469387675, 139.69807225994634],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 666,
    name: "felice domani nakameguro",
    category: "cafe",
    area: "目黒区",
    position: [35.6446472299723, 139.6973287540848],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 667,
    name: "namaikiloungeNAKAMEGURO",
    category: "cafe",
    area: "目黒区",
    position: [35.644623409603106, 139.69842795653423],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 668,
    name: "I’m donut ? 中目黒",
    category: "cafe",
    area: "目黒区",
    position: [35.64443284644633, 139.69935128659867],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 669,
    name: "Café Apéro 中目黒店",
    category: "cafe",
    area: "目黒区",
    position: [35.64374544284094, 139.6977579016833],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 670,
    name: "tractor morning",
    category: "restaurant",
    area: "目黒区",
    position: [35.64558597741231, 139.70184642311804],
    image: "/images/homerogo.png" ,
    description: "レストラン",
  },{
    id: 671,
    name: "ROJU CAFE",
    category: "cafe",
    area: "目黒区",
    position: [35.64381715276978, 139.70181700929484],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 672,
    name: "聖林館",
    category: "cafe",
    area: "目黒区",
    position: [35.642858555009646, 139.6990490142242],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 673,
    name: "Tempo by known unknown",
    category: "cafe",
    area: "目黒区",
    position: [35.64128085128319, 139.69506521855868],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
  {
    id: 674,
    name: "REWIND CREAM CLUB",
    category: "cafe",
    area: "目黒区",
    position: [35.638415270586215, 139.69216077324353],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
  {
    id: 675,
    name: "ALLEY CATS YUTENJI",
    category: "cafe",
    area: "目黒区",
    position: [35.63797440290822, 139.6924885122056],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 676,
    name: "Bonnet./ボネ",
    category: "cafe",
    area: "目黒区",
    position: [35.63713858459267, 139.69226248533522],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 677,
    name: "SANU NOWHERE",
    category: "cafe",
    area: "目黒区",
    position: [35.638669234974245, 139.69793579537955],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 678,
    name: "SANBARCO 東京・中目黒店",
    category: "cafe",
    area: "目黒区",
    position: [35.63860682683168, 139.697981171503],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 679,
    name: "HALO",
    category: "cafe",
    area: "目黒区",
    position: [35.635628954398726, 139.70133112759507],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 680,
    name: "Bubbles Chill",
    category: "cafe",
    area: "目黒区",
    position: [35.63188805687863, 139.68639902498134],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
{
    id: 681,
    name: "Hummingbird coffee",
    category: "cafe",
    area: "目黒区",
    position: [35.62968242367119, 139.68784945225434],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 682,
    name: "WOODBERRY COFFEE 学芸大学店",
    category: "cafe",
    area: "目黒区",
    position: [35.629374481538385, 139.68601554446275],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 683,
    name: "P.S.COFFEE",
    category: "cafe",
    area: "目黒区",
    position: [35.628898942412825, 139.6889116061794],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 684,
    name: "Nature/Pizza TOSCANA 学芸大学",
    category: "restaurant",
    area: "目黒区",
    position: [35.62847180004894, 139.68503664932],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 685,
    name: "マッターホーン",
    category: "cafe",
    area: "目黒区",
    position: [35.6281046532636, 139.6846790544193],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 686,
    name: "WR. ダブリューアール",
    category: "cafe",
    area: "目黒区",
    position: [35.62738565259159, 139.68426499716585],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 687,
    name: "(ee).",
    category: "cafe",
    area: "目黒区",
    position: [35.628127712642076, 139.68583590480478],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 688,
    name: "goodcoffee学芸大学 by goodroom",
    category: "cafe",
    area: "目黒区",
    position: [35.621041122659996, 139.68158556315475],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 689,
    name: "MU COFFEE",
    category: "cafe",
    area: "目黒区",
    position: [35.62282019840669, 139.6735749033669],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 690,
    name: "MINIMAL MAATミニマルマート自由が丘 美容室W",
    category: "cafe",
    area: "目黒区",
    position: [35.6087137245816, 139.66888949268775],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 691,
    name: "プースカフェ自由ヶ丘",
    category: "cafe",
    area: "目黒区",
    position: [35.60818250645637, 139.6660528115776],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 692,
    name: "tomoru（トモル）",
    category: "cafe",
    area: "目黒区",
    position: [35.60736623758302, 139.66788549882025],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 693,
    name: "PIZZA17 ピッツァイナ",
    category: "cafe",
    area: "目黒区",
    position: [35.607210756855004, 139.66669026801543],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 694,
    name: "𝐃𝐀𝐘 𝐊𝐀𝐅𝐅𝐄",
    category: "cafe",
    area: "目黒区",
    position: [35.618533636948136, 139.69913021865287],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 695,
    name: "神乃珈琲 目黒店",
    category: "cafe",
    area: "目黒区",
    position: [35.62842749330999, 139.6940458639843],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
  {
    id: 696,
    name: "クニマコーヒー",
    category: "cafe",
    area: "目黒区",
    position: [35.63163700831736, 139.6999317158154],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 697,
    name: "AKHA AMA COFFEE MEGURO/アカアマコーヒー",
    category: "cafe",
    area: "目黒区",
    position: [35.631402446322504, 139.70280971210784],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 698,
    name: "Coffee Base MEGURO",
    category: "cafe",
    area: "目黒区",
    position: [35.633606446462785, 139.71016652504056],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },{
    id: 699,
    name: "yoka",
    category: "cafe",
    area: "目黒区",
    position: [35.63112844036683, 139.71231045386867],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
  },
    ///ここまで目黒区

    ///ここから大田区

{
    id: 700,
    name: "カジュアルイタリアン PASTA R1 (パスタ アールワン)田園調布",
    category: "restaurant",
    area: "太田区",
    position: [35.596659819909235, 139.66692509731095],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},
{
    id: 701,
    name: "CLIP",
    category: "cafe",
    area: "太田区",
    position: [35.58695974655467, 139.68287581764181],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 702,
    name: "in the LIBRARY",
    category: "cafe",
    area: "太田区",
    position: [35.573935460910604, 139.70142388615125],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 703,
    name: "Try Many Times Club",
    category: "cafe",
    area: "太田区",
    position: [35.57689242760596, 139.70646525933662],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 704,
    name: "SSYET",
    category: "cafe",
    area: "太田区",
    position: [35.57002482248591, 139.71737091195422],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 705,
    name: "thy coffee Atelier",
    category: "cafe",
    area: "太田区",
    position: [35.561871041910315, 139.72900324870417],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 706,
    name: "珈琲亭ルアン",
    category: "kissa",
    area: "太田区",
    position: [35.586058886144244, 139.7268160653046],
    image: "/images/homerogo.png" ,
    description: "喫茶店",
},{
    id: 707,
    name: "ブルーコーナーUC店",
    category: "restaurant",
    area: "太田区",
    position: [35.542922818035514, 139.79001367858336],
    image: "/images/homerogo.png" ,
    description: "レストラン",
},

    ///ここまで大田区

    ///ここから品川区

{
    id: 750,
    name: "𝐃𝐀𝐘 𝐂𝐎𝐅𝐅𝐄𝐄",
    category: "cafe",
    area: "品川区",
    position: [35.627754076187514, 139.71200425579826],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},
{
    id: 751,
    name: "PARLOR NOON",
    category: "cafe",
    area: "品川区",
    position: [35.632790241592886, 139.71542542765545],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 752,
    name: "Pizzeria&Trattoria GONZO 目黒店",
    category: "restaurant",
    area: "品川区",
    position: [35.63340148176718, 139.71745421617115],
    image: "/images/homerogo.png" ,
    description: "レストラン",
},{
    id: 753,
    name: "OMOカフェ＆バル",
    category: "cafe",
    area: "品川区",
    position: [35.622469527259724, 139.72152928274275],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 754,
    name: "WHAT CAFE",
    category: "cafe",
    area: "品川区",
    position: [35.62196119753274, 139.74803381923056],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 755,
    name: "昼月",
    category: "cafe",
    area: "品川区",
    position: [35.61641789940054, 139.7108672160311],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 756,
    name: "surume",
    category: "cafe",
    area: "品川区",
    position: [35.610045186930684, 139.70822229731002],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 757,
    name: "Chilling Coffee&Bake",
    category: "cafe",
    area: "品川区",
    position: [35.6045666824513, 139.70245086367476],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 758,
    name: "Bottega Mimosa",
    category: "cafe",
    area: "品川区",
    position: [35.60335351232454, 139.70675969205547],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},

    ///ここまで品川区

    ///ここから新宿区
{
    id: 800,
    name: "Arbor Coffee",
    category: "cafe",
    area: "新宿区",
    position: [35.70717818984431, 139.7379452066471],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},
{
    id: 801,
    name: "AKHA AMA COFFEE KAGURAZAKA/アカアマコーヒー",
    category: "cafe",
    area: "新宿区",
    position: [35.70473784444403, 139.73718598130623],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},
{
    id: 802,
    name: "elm green coffee",
    category: "cafe",
    area: "新宿区",
    position: [35.70483568012811, 139.7346415413367],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 803,
    name: "latte All day diner",
    category: "cafe",
    area: "新宿区",
    position: [35.70201090649546, 139.74118084118035],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 804,
    name: "CANAL CAFE",
    category: "cafe",
    area: "新宿区",
    position: [35.70002920199309, 139.74275773904228],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 805,
    name: "400℃ PIZZA TOKYO",
    category: "restaurant",
    area: "新宿区",
    position: [35.700232221473726, 139.73934704266432],
    image: "/images/homerogo.png" ,
    description: "レストラン",
},{
    id: 806,
    name: "CRAZY BRAVO",
    category: "restaurant",
    area: "新宿区",
    position: [35.70486208390556, 139.7309077447231],
    image: "/images/homerogo.png" ,
    description: "レストラン",
},{
    id: 807,
    name: "珈琲ロン COFFEE LAWN",
    category: "kissa",
    area: "新宿区",
    position: [35.685834081208526, 139.7288072934378],
    image: "/images/homerogo.png" ,
    description: "喫茶店",
},{
    id: 808,
    name: "バンダラ ランカ",
    category: "restaurant",
    area: "新宿区",
    position: [35.68428400948382, 139.71792098989624],
    image: "/images/homerogo.png" ,
    description: "レストラン",
},{
    id: 809,
    name: "marron papier of seoul 新宿",
    category: "cafe",
    area: "新宿区",
    position: [35.68336535607103, 139.71615380110921],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 810,
    name: "夏目坂珈琲",
    category: "cafe",
    area: "新宿区",
    position: [35.702917013092055, 139.7200998899654],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},{
    id: 811,
    name: "JHONDEE COFFEE",
    category: "cafe",
    area: "新宿区",
    position: [35.710722064373485, 139.7126037073258],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},
    ///ここまで新宿区

    ///ここから渋谷区
{
    id: 900,
    name: "UPLIGHT COFFEE",
    category: "cafe",
    area: "渋谷区",
    position: [35.65924368186307, 139.7020891390485],
    image: "/images/homerogo.png" ,
    description: "カフェ・喫茶",
},

    ///ここまで渋谷区

    ///ここから台東区

  {
    id: 1050,
    name: "八三六",
    category: "cafe",
    area: "台東区",
    position: [35.72778946222348, 139.7653095315551],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1051,
    name: "喫茶ニカイ",
    category: "cafe",
    area: "台東区",
    position: [35.72348647304826, 139.76870177868022],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1052,
    name: "cafe & bar 花重谷中茶屋",
    category: "cafe",
    area: "台東区",
    position: [35.723570948509256, 139.77013836264084],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1053,
    name: "カヤバ珈琲",
    category: "cafe",
    area: "台東区",
    position: [35.721167416260336, 139.77075435707894],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1054,
    name: "LUPI COFFEE",
    category: "cafe",
    area: "台東区",
    position: [35.715826669555135, 139.78252822692636],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1055,
    name: "ROUTE BOOKS",
    category: "cafe",
    area: "台東区",
    position: [35.71392908856046, 139.78072499435746],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1056,
    name: "Nagi Ueno",
    category: "cafe",
    area: "台東区",
    position: [35.7114189597793, 139.77909748213673],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1057,
    name: "不純喫茶ドープ 上野御徒町店",
    category: "kissa",
    area: "台東区",
    position: [35.705873762836404, 139.77053522519765],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1058,
    name: "WOODWORK / 株式会社F.Maker / Welcome COFFEE",
    category: "cafe",
    area: "台東区",
    position: [35.70625228349862, 139.77805334625964],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1059,
    name: "KIELO COFFEE Akihabara",
    category: "cafe",
    area: "台東区",
    position: [35.70186706653624, 139.77600369534292],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1060,
    name: "MIA MIA Kuramae",
    category: "cafe",
    area: "台東区",
    position: [35.705005494226356, 139.78316068119378],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1061,
    name: "蕪木",
    category: "cafe",
    area: "台東区",
    position: [35.70412419493631, 139.78588474153236],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
 {
    id: 1062,
    name: "Ikoi.ハナレ",
    category: "cafe",
    area: "台東区",
    position: [35.70311792976743, 139.78422830848763],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
  {
    id: 1063,
    name: "ARC",
    category: "cafe",
    area: "台東区",
    position: [35.70311792976743, 139.78422830848763],
    images:  ["/images/homerogo.png",],
    description: "カフェ・喫茶",
  },
{
    id: 1064,
    name: "SOL'S COFFEE ROASTERY",
    category: "cafe",
    area: "台東区",
    position: [35.70142370213179, 139.78835229889026],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1065,
    name: "ZONO BAGEL",
    category: "cafe",
    area: "台東区",
    position: [35.70229410008374, 139.7886886476563],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1066,
    name: "喫茶 半月",
    category: "cafe",
    area: "台東区",
    position: [35.70375336624426, 139.7899489166558],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1067,
    name: "Coffee Wrights 蔵前 ロースタリー＆カフェ",
    category: "cafe",
    area: "台東区",
    position: [35.70405274356082, 139.78971532973281],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },  
  {
    id: 1068,
    name: "Coffee & Bar gg GENIE",
    category: "cafe",
    area: "台東区",
    position: [35.70403065883994, 139.79075423644963],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1069,
    name: "バーガー喫茶 チルトコ",
    category: "cafe",
    area: "台東区",
    position: [35.70311792976743, 139.78422830848763],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1070,
    name: "COBACHI CHAI",
    category: "cafe",
    area: "台東区",
    position: [35.70564847663801, 139.79133436212234],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1071,
    name: "JULLEY chai stand and bake",
    category: "cafe",
    area: "台東区",
    position: [35.705431536980875, 139.79185935928282],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1072,
    name: "コフィノワ",
    category: "cafe",
    area: "台東区",
    position: [35.70519497798, 139.79165668057382],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1073,
    name: "BARK BAKE & ROAST",
    category: "cafe",
    area: "台東区",
    position: [35.70468000319559, 139.79204934025609],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1074,
    name: "ambers",
    category: "cafe",
    area: "台東区",
    position: [35.70565660535303, 139.79244323374587],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1075,
    name: "トロワ",
    category: "cafe",
    area: "台東区",
    position: [35.70704941818297, 139.79150332538245],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1076,
    name: "FEBRUARY CAFE",
    category: "cafe",
    area: "台東区",
    position: [35.70833984012545, 139.7946691136675],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1077,
    name: "MOCCA COFFEE Asakusa Cafe",
    category: "cafe",
    area: "台東区",
    position: [35.707655660247255, 139.7951832916791],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1078,
    name: "KIELO COFFEE ASAKUSA",
    category: "cafe",
    area: "台東区",
    position: [35.70990826973117, 139.79546348872242],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1079,
    name: "ORTIGA オルティガ",
    category: "cafe",
    area: "台東区",
    position: [35.710552895711004, 139.79480564508563],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1080,
    name: "Alchemist Asakusa",
    category: "cafe",
    area: "台東区",
    position: [35.711505932193035, 139.7948088620785],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1081,
    name: "コーヒーショップ カリブ",
    category: "kissa",
    area: "台東区",
    position: [35.7128487856019, 139.79697858254693],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1082,
    name: "Feb's coffee & scone",
    category: "cafe",
    area: "台東区",
    position: [35.71593305762925, 139.79850756297535],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1083,
    name: "annorum / annorum cafe",
    category: "cafe",
    area: "台東区",
    position: [35.718068403315314, 139.79756900887708],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1084,
    name: "CU",
    category: "cafe",
    area: "台東区",
    position: [35.71534368629337, 139.7930318616245],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1085,
    name: "CAFE / Sensing Touch of Earth",
    category: "cafe",
    area: "台東区",
    position: [35.71510217550083, 139.78883860383763],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1086,
    name: "hitoma コーヒーとお酒",
    category: "cafe",
    area: "台東区",
    position: [35.711047451006785, 139.7814555327818],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1087,
    name: "ヨコオカフェ",
    category: "cafe",
    area: "台東区",
    position: [35.70965278250637, 139.78234147847755],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1088,
    name: "[Cafe&Lunch] TOE LIBRARY PARC",
    category: "cafe",
    area: "台東区",
    position: [35.715836865879716, 139.78737246655126],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1089,
    name: "トロント",
    category: "cafe",
    area: "台東区",
    position: [35.71979520879524, 139.78447189928005],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1090,
    name: "レボン快哉湯 Cafe & Roastery",
    category: "cafe",
    area: "台東区",
    position: [35.72222638470747, 139.7848044888178],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1091,
    name: "EN CAFE",
    category: "cafe",
    area: "台東区",
    position: [35.703497309048906, 139.7914350021551],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1092,
    name: "Nui. HOSTEL & BAR LOUNGE",
    category: "cafe",
    area: "台東区",
    position: [35.703809970690344, 139.7934490017072],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1093,
    name: "McLean-GOOD OL' PARLOR-",
    category: "cafe",
    area: "台東区",
    position: [35.70287999913085, 139.79135602178056],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1094,
    name: "SUNDAE APART",
    category: "cafe",
    area: "台東区",
    position: [35.70235087250637, 139.79011208087638],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1095,
    name: "KURAMAE CANNELE",
    category: "cafe",
    area: "台東区",
    position: [35.702141217687604, 139.79036280672926],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1096,
    name: "SOL'S COFFEE ROASTERY",
    category: "cafe",
    area: "台東区",
    position: [35.70144502418589, 139.7883438740591],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1097,
    name: "dotcom coffee 浅草橋",
    category: "cafe",
    area: "台東区",
    position: [35.699719692795625, 139.78184170210457],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1098,
    name: "SABO TOKYO",
    category: "cafe",
    area: "台東区",
    position: [35.69836266790219, 139.78404351875776],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1099,
    name: "上野 御徒町 シーシャバー Asile Smoke",
    category: "cafe",
    area: "台東区",
    position: [35.70786424325922, 139.77147157110798],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1100,
    name: "コーヒーショップギャラン",
    category: "cafe",
    area: "台東区",
    position: [35.71116406371657, 139.77526783515083],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1101,
    name: "喫茶ソイル",
    category: "cafe",
    area: "台東区",
    position: [35.71934594008799, 139.76924659551915],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1102,
    name: "ル・コワン",
    category: "cafe",
    area: "台東区",
    position: [35.72372829248821, 139.76749642675077],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },


    ///ここまで台東区

    ///ここから千代田区

{
    id: 1150,
    name: "__ IS LIFE Akihabara",
    category: "cafe",
    area: "千代田区",
    position: [35.699433724620725, 139.7770523365921],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1151,
    name: "WAND",
    category: "cafe",
    area: "千代田区",
    position: [35.696540898252614, 139.78032938915723],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1152,
    name: "Sta.神田",
    category: "restaurant",
    area: "千代田区",
    position: [35.69724711602648, 139.7700194484066],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1153,
    name: "喫茶ちそう",
    category: "kissa",
    area: "千代田区",
    position: [35.69551458125847, 139.76069158471296],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },{
    id: 1154,
    name: "CAFÉ ラドリオ",
    category: "cafe",
    area: "千代田区",
    position: [35.695628837506696, 139.7597956282426],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1155,
    name: "肆-YON-",
    category: "cafe",
    area: "千代田区",
    position: [35.69581525523904, 139.75866272462645],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1156,
    name: "さぼうる",
    category: "kissa",
    area: "千代田区",
    position: [35.69557471614794, 139.75859608323725],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },{
    id: 1157,
    name: "PASSAGE bis! BOOKS & CAFE",
    category: "cafe",
    area: "千代田区",
    position: [35.69521390614585, 139.7591588327453],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1158,
    name: "ミロンガ·ヌオーバ",
    category: "kissa",
    area: "千代田区",
    position: [35.6955919585279, 139.75967727557222],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },{
    id: 1159,
    name: "10 DIXANS ディゾン水道橋店",
    category: "cafe",
    area: "千代田区",
    position: [35.6995328968095, 139.75536555575377],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1160,
    name: "SIIM COFFEE",
    category: "cafe",
    area: "千代田区",
    position: [35.701081552506515, 139.75426939312632],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1161,
    name: "SUNDAY",
    category: "restaurant",
    area: "千代田区",
    position: [35.70138640244683, 139.75108601672883],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1162,
    name: "10 DIXANS ディゾン九段下店",
    category: "cafe",
    area: "千代田区",
    position: [35.69626729428814, 139.75209783972642],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1163,
    name: "Wine and Coffee A",
    category: "cafe",
    area: "千代田区",
    position: [35.69950910952992, 139.74792129563963],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1164,
    name: "CAFÉ 33",
    category: "cafe",
    area: "千代田区",
    position: [35.69233169425512, 139.7493635222659],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1165,
    name: "ギャラリー册",
    category: "cafe",
    area: "千代田区",
    position: [35.69139060101639, 139.74688509682403],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1166,
    name: "palba coffee croft",
    category: "cafe",
    area: "千代田区",
    position: [35.69220098752486, 139.7426685548385],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1167,
    name: "成 naru",
    category: "cafe",
    area: "千代田区",
    position: [35.6920355170941, 139.742056995314],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1168,
    name: "No.4",
    category: "cafe",
    area: "千代田区",
    position: [35.68818485115943, 139.73598574268235],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1169,
    name: "SR HIRAKAWACHO",
    category: "cafe",
    area: "千代田区",
    position: [35.683114854158106, 139.73982840372014],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1170,
    name: "ブヴェット東京",
    category: "cafe",
    area: "千代田区",
    position: [35.673725436626356, 139.75917091716727],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1171,
    name: "THE BLUE (ザ・ブルー)",
    category: "cafe",
    area: "千代田区",
    position: [35.673543564117765, 139.760256996796],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1172,
    name: "THE STAND",
    category: "cafe",
    area: "千代田区",
    position: [35.674791997469384, 139.76265542056456],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1173,
    name: "COFFEE GALLERY 有楽町マルイ",
    category: "cafe",
    area: "千代田区",
    position: [35.67411571754136, 139.76362092565049],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1174,
    name: "BUG Cafe",
    category: "cafe",
    area: "千代田区",
    position: [35.678541564005144, 139.767280600524],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1175,
    name: "resonance / レゾナンス",
    category: "restaurant",
    area: "千代田区",
    position: [35.678490282937695, 139.76500282480637],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1176,
    name: "オザミトーキョー 丸の内",
    category: "restaurant",
    area: "千代田区",
    position: [35.68105622695876, 139.76405925628166],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1177,
    name: "RIGOLETTO WINE AND BAR",
    category: "restaurant",
    area: "千代田区",
    position: [35.68247729091749, 139.76450424445295],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1178,
    name: "La Patisserie by Aman Tokyo",
    category: "cafe",
    area: "千代田区",
    position: [35.68552766544493, 139.76528948102228],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },


    ///ここまで千代田区

    ///ここから中央区

{
    id: 1200,
    name: "トリコロール本店",
    category: "kissa",
    area: "中央区",
    position: [35.6701818051637, 139.76506896463627],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },
{
    id: 1201,
    name: "AUX BACCHANALES 銀座",
    category: "cafe",
    area: "中央区",
    position: [35.671771532262845, 139.7614833796178],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1202,
    name: "アンリ・シャルパンティエ 銀座松屋店",
    category: "cafe",
    area: "中央区",
    position: [35.672146742737056, 139.76622364456279],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1203,
    name: "DAZZLE",
    category: "restaurant",
    area: "中央区",
    position: [35.673716683242056, 139.76594409048582],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1204,
    name: "サンミケーレ",
    category: "restaurant",
    area: "中央区",
    position: [35.67385491551935, 139.76925012141592],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1205,
    name: "X coffee GINZA",
    category: "cafe",
    area: "中央区",
    position: [35.6726996813036, 139.76926227594134],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1206,
    name: "dotcom coffee 新富",
    category: "cafe",
    area: "中央区",
    position: [35.672272260905046, 139.7728472726828],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1207,
    name: "Alchemist Kyobashi",
    category: "cafe",
    area: "中央区",
    position: [35.676639734099155, 139.76971001411923],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1208,
    name: "BONGENCOFFEE Tokyo Nihonbashi",
    category: "cafe",
    area: "中央区",
    position: [35.67683152376841, 139.77371527059583],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1209,
    name: "カフェ ampere 本の森ちゅうおう 八丁堀",
    category: "cafe",
    area: "中央区",
    position: [35.67371252263082, 139.77575313657636],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1210,
    name: "SR Coffee Roaster",
    category: "cafe",
    area: "中央区",
    position: [35.68197226783062, 139.77905821635593],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1211,
    name: "CAFE DANCE",
    category: "cafe",
    area: "中央区",
    position: [35.68271804456759, 139.77799198165135],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1212,
    name: "teal",
    category: "cafe",
    area: "中央区",
    position: [35.68340682504891, 139.77860778566273],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1213,
    name: "ザ マンダリン オリエンタル グルメ ショップ",
    category: "cafe",
    area: "中央区",
    position: [35.68682827294573, 139.77294457847822],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1214,
    name: "IPPUKU&MATCHA",
    category: "cafe",
    area: "中央区",
    position: [35.68730942158042, 139.7729820202201],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1215,
    name: "JUSTA BURGER",
    category: "restaurant",
    area: "中央区",
    position: [35.68854368072095, 139.77454701973352],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1216,
    name: "分身ロボットカフェ DAWN ver.β（Ory Cafe）",
    category: "cafe",
    area: "中央区",
    position: [35.68932659640438, 139.7761233598171],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1217,
    name: "Parklet Nihonbashi",
    category: "cafe",
    area: "中央区",
    position: [35.6869683302785, 139.7788538234718],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1218,
    name: "Pizza Tane",
    category: "restaurant",
    area: "中央区",
    position: [35.68642056788848, 139.77992325592862],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1219,
    name: "Kitade Tacos COMMISSARY",
    category: "restaurant",
    area: "中央区",
    position: [35.68905366338614, 139.7774288797579],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1220,
    name: "FORME",
    category: "cafe",
    area: "中央区",
    position: [35.69010215157691, 139.77851326944466],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1221,
    name: "Unison Tailor Ningyocho",
    category: "cafe",
    area: "中央区",
    position: [35.68697342199173, 139.7824583824169],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1222,
    name: "10 DIXANS ディゾン人形町店",
    category: "cafe",
    area: "中央区",
    position: [35.687996631631634, 139.78443184381513],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1223,
    name: "Single O Hamacho",
    category: "cafe",
    area: "中央区",
    position: [35.68404621478465, 139.78931199655588],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1224,
    name: "NEXPECT COFFEE",
    category: "cafe",
    area: "中央区",
    position: [35.69128624334629, 139.7768809497031],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1225,
    name: "ovgo Baker Edo St.",
    category: "cafe",
    area: "中央区",
    position: [35.69148069631774, 139.77939489757077],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1226,
    name: "BERTH COFFEE",
    category: "cafe",
    area: "中央区",
    position: [35.69155361605556, 139.7813402143638],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1227,
    name: "テ",
    category: "cafe",
    area: "中央区",
    position: [35.69149151183284, 139.78364581284018],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1228,
    name: "Parlors",
    category: "cafe",
    area: "中央区",
    position: [35.6926120213865, 139.7837512179538],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1229,
    name: "Azure coffee(アズールコーヒー)",
    category: "cafe",
    area: "中央区",
    position: [35.692483693020286, 139.78631582277376],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1230,
    name: "Bridge COFFEE & ICECREAM",
    category: "cafe",
    area: "中央区",
    position: [35.69476604919711, 139.78394216674678],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1231,
    name: "abno",
    category: "cafe",
    area: "中央区",
    position: [35.69529897851223, 139.7836350053149],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  
    ///ここまで中央区

    ///ここから港区

{
    id: 1250,
    name: "水色",
    category: "restaurant",
    area: "港区",
    position: [35.66494919301578, 139.76252082104725],
    image: "/images/homerogo.png",
    description: "レストラン",
  },
  {
    id: 1251,
    name: "鉄板和食とワイン 萬鉄 VIN TETSU",
    category: "restaurant",
    area: "港区",
    position: [35.66494919301578, 139.76252082104725],
    image: "/images/homerogo.png",
    description: "レストラン",
  },
  {
    id: 1252,
    name: "charcoal 新橋虎ノ門店",
    category: "cafe",
    area: "港区",
    position: [35.665954312180276, 139.75429664215721],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1253,
    name: "flour+water 虎ノ門",
    category: "restaurant",
    area: "港区",
    position: [35.66740524134157, 139.74684520435696],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1254,
    name: "Pizza 4P's Tokyo",
    category: "restaurant",
    area: "港区",
    position: [35.66155971394603, 139.74351576196545],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1255,
    name: "__ IS LIFE",
    category: "cafe",
    area: "港区",
    position: [35.65186466664776, 139.75057217639272],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1256,
    name: "eos",
    category: "restaurant",
    area: "港区",
    position: [35.651724480335304, 139.74564756900816],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1257,
    name: "SISIRI 東麻布店",
    category: "kissa",
    area: "港区",
    position: [35.65692595168521, 139.73965880608085],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },{
    id: 1258,
    name: "CHIHYE COFFEE",
    category: "cafe",
    area: "港区",
    position: [35.65611762464319, 139.7347214912214],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1259,
    name: "MONSTER BREW COFFEE",
    category: "cafe",
    area: "港区",
    position: [35.64797402176411, 139.7467700133038],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1260,
    name: "スタンドビー",
    category: "cafe",
    area: "港区",
    position: [35.64503972611081, 139.74540672487245],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1261,
    name: "KITASANDO COFFEE ROASTERY",
    category: "cafe",
    area: "港区",
    position: [35.64090215813364, 139.74065564452158],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1262,
    name: "MoN Garden Restaurant “LAUBE”",
    category: "cafe",
    area: "港区",
    position: [35.63969469560185, 139.74181841182127],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1263,
    name: "LOOPS",
    category: "cafe",
    area: "港区",
    position: [35.63659792338828, 139.74012908039825],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1264,
    name: "VERVE COFFEE ROASTERS NEWoMan TAKANAWA",
    category: "cafe",
    area: "港区",
    position: [35.63492629383799, 139.73906119186094],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1265,
    name: "喫茶ダリ",
    category: "kissa",
    area: "港区",
    position: [35.628736019884386, 139.7422834909696],
    image: "/images/homerogo.png",
    description: "喫茶店",
  },{
    id: 1266,
    name: "タランテッラ ダ ルイジ",
    category: "restaurant",
    area: "港区",
    position: [35.6446284667775, 139.73128807814922],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1267,
    name: "YAECA HOME STORE",
    category: "cafe",
    area: "港区",
    position: [35.642264434698944, 139.72863424601434],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1268,
    name: "カフェ ラ・ボエム 白金",
    category: "restaurant",
    area: "港区",
    position: [35.63917510684912, 139.72303583974457],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1269,
    name: "YOLO cafe&bar赤坂",
    category: "cafe",
    area: "港区",
    position: [35.67481276307686, 139.73664569778228],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1270,
    name: "JAIME",
    category: "cafe",
    area: "港区",
    position: [35.668642281170065, 139.7333579996835],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1271,
    name: "Marble Gallery Café",
    category: "cafe",
    area: "港区",
    position: [35.6677524391253, 139.73339887256938],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1272,
    name: "K-POPバー＆カフェK-bridge 六本木",
    category: "cafe",
    area: "港区",
    position: [35.6650265001897, 139.73221477901734],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1273,
    name: "um cafe & bar",
    category: "cafe",
    area: "港区",
    position: [35.66399332564146, 139.7320475068176],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1274,
    name: "シーシャカフェ&バーmuse/(ミューズ)六本木店（hookah lounge muse）",
    category: "cafe",
    area: "港区",
    position: [35.6640152941852, 139.73240443313966],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1275,
    name: "シーシャカフェ＆バーmusch（ムッシュ）六本木店（hookah lounge musch）",
    category: "cafe",
    area: "港区",
    position: [35.66369015911326, 139.7315013013836],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1276,
    name: "Roppongi Coffee 本店",
    category: "cafe",
    area: "港区",
    position: [35.66265485274682, 139.7303974700877],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1277,
    name: "オービカ モッツァレラバー 六本木ヒルズ店",
    category: "restaurant",
    area: "港区",
    position: [35.66119385642028, 139.72967170499177],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1278,
    name: "ナプレ 東京ミッドタウン店",
    category: "restaurant",
    area: "港区",
    position: [35.666211362125665, 139.7301921182032],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1279,
    name: "La Sfoglina",
    category: "restaurant",
    area: "港区",
    position: [35.66543488021315, 139.7278272479395],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1280,
    name: "WONDERFUL LIFE（ワンダフルライフ）",
    category: "cafe",
    area: "港区",
    position: [35.66029936361636, 139.7246186161895],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1281,
    name: "Café Apéro 西麻布本店",
    category: "cafe",
    area: "港区",
    position: [35.658669643659614, 139.72354141702115],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1282,
    name: "リトルダーリン",
    category: "cafe",
    area: "港区",
    position: [35.66859381315667, 139.72462027069574],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
{
    id: 1283,
    name: "LATTE ART MANIA TOKYO",
    category: "cafe",
    area: "港区",
    position: [35.67119383436906, 139.71645794978528],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1284,
    name: "C.O.D",
    category: "restaurant",
    area: "港区",
    position: [35.67037319813166, 139.71426293652144],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1285,
    name: "ALESSI STORE TOKYO / ALESSI CAFFÉ",
    category: "cafe",
    area: "港区",
    position: [35.66703020230247, 139.71625556552215],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1286,
    name: "TAVERN by the green",
    category: "restaurant",
    area: "港区",
    position: [35.66545096304844, 139.71134536108943],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1287,
    name: "CICADA",
    category: "restaurant",
    area: "港区",
    position: [35.66285516667444, 139.71263263702454],
    image: "/images/homerogo.png",
    description: "レストラン",
  },{
    id: 1288,
    name: "一保堂茶舖 青山店",
    category: "cafe",
    area: "港区",
    position: [35.66253071806856, 139.71753968661577],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },{
    id: 1289,
    name: "HERE! YOU ARE. COFFEE",
    category: "cafe",
    area: "港区",
    position: [35.662216738953894, 139.7185058580021],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
  {
    id: 1290,
    name: "THE CAFE by cadet",
    category: "cafe",
    area: "港区",
    position: [35.660384311453285, 139.71445935167785],
    image: "/images/homerogo.png",
    description: "カフェ・喫茶",
  },
    ///ここまで港区



];

const searchFilters = location.state?.searchFilters;

const filteredCafes = cafes.filter((cafe) => {
  const categoryMatch =
    !searchFilters?.categories?.length ||
    searchFilters.categories.includes(cafe.category);

  const areaMatch =
    !searchFilters?.areas?.length ||
    searchFilters.areas.includes(cafe.area);

  return categoryMatch && areaMatch;
});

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