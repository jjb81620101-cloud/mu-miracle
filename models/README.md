# 自訂 3D 骨骼模型（.glb）替換指南

本遊戲已內建 **路線 A（Three.js `GLTFLoader` + `SkeletonUtils` + `AnimationMixer`）** 3D 骨骼模型系統，涵蓋**全部 5 職業英雄**與**全地圖怪物／黃金部隊／世界王 Boss**。  
系統已預設串接多組開源骨骼動畫 `.glb` 並自動套用 MU 色彩、黃金金屬光澤、Boss 光環與武器／翅膀骨骼掛載；若您日後想替換成從 Meshy、Tripo、Sketchfab 或 Mixamo 匯出的專屬 `.glb`，**不需修改任何程式碼**，直接放到下方對應路徑即可自動覆蓋！

## 1. 英雄模型路徑（`public/models/heroes/`）

| 職業 | 檔案路徑 |
|---|---|
| 劍士 / 騎士 (DK) | `public/models/heroes/dk.glb` |
| 魔法師 / 魔導師 (DW) | `public/models/heroes/dw.glb` |
| 弓箭手 / 聖射手 (FE) | `public/models/heroes/fe.glb` |
| 魔劍士 (MG) | `public/models/heroes/mg.glb` |
| 聖導師 (DL) | `public/models/heroes/dl.glb` |
| 共用預設（選填） | `public/models/heroes/default.glb` |

## 2. 怪物與 Boss 模型路徑（`public/models/monsters/`）

載入優先順序：**單一怪物 ID**（`public/models/monsters/<id>.glb`） → **怪物類型**（`public/models/monsters/<bodyStyle>.glb`） → **內建對應體型骨骼動畫 `.glb`**。

| 體型分類（`bodyStyle`） | 對應怪物範例 | 類型共用覆蓋路徑 | 單隻指定覆蓋範例 |
|---|---|---|---|
| 飛行／龍類 | 幼龍、火龍王、黃金火龍、黑鳳凰、巴哈姆特 | `drakan.glb`、`phoenix.glb`、`golden_dragon.glb` | `budge_dragon.glb`、`phoenix_of_darkness.glb` |
| 四足獵手／野獸 | 幼蛛、蠻牛怪、毒牛怪、黃金蜥蜴王、海魔希特拉 | `spider.glb`、`bull.glb`、`hydra.glb` | `golden_lizard_king.glb`、`wb_hydra.glb` |
| 人形／不死／女王 | 骷髏戰士、冰后、銀弓女武神、戈登、死神騎士 | `skeleton.glb`、`death_knight.glb`、`ice_queen.glb` | `dark_skeleton.glb`、`gorgon.glb` |
| 重裝巨怪／世界王 | 雪人、雪人王、黃金哥布林、黃金泰坦、巴洛克、冰魔、困頓魔王 | `yeti.glb`、`balrog.glb`、`kundun.glb` | `wb_kundun.glb`、`wb_ice_golem.glb` |
| 血色城堡建築目標 | 城門、水晶靈柩（預設保留雕刻建築） | `bc_gate.glb`、`bc_statue.glb` | `bc_castle_gate.glb`、`bc_crystal_statue.glb` |

## 建議模型規格
- **格式**：標準二進位 `.glb`（建議單檔 `< 3 MB`，手機載入最流暢）。
- **英雄骨架命名**：支援 Mixamo（`mixamorigRightHand` / `mixamorigLeftHand` / `mixamorigSpine2`）、Unity Humanoid 與 Blender（`Hand_R` / `Hand_L` / `Chest`），自動掛載 MU 武器、盾牌與翅膀。
- **動畫 Clip**：建議包含 `Idle` 與 `Run`／`Walk`（怪物另支援 `Death` 倒地動作）。
- **開關切換**：在遊戲內 `⚙️ 掛機設定 → ⚡ 喝藥與掛機輔助` 可隨時開關「🧍 3D 骨骼模型（路線 A・英雄與怪物 .glb 渲染）」。
