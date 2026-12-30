window.CARDIO_LECTURES = window.CARDIO_LECTURES || {};
window.CARDIO_LECTURES["30"] = {
  "meta": {
    "id": "30",
    "code": "20260907-1",
    "title": "影像診斷學 III：心臟電腦斷層（CT）原理、影像解剖與診斷工具比較",
    "short_title": "Multi-slice CT、ECG-Gating、MIP/AIP/VR、心臟解剖與 Cardiac MRI",
    "teacher": "吳銘庭",
    "category": 7,
    "cat_label": "類別七｜影像診斷學",
    "difficulty": 4,
    "recommended_years": "117（Part 1 Q28 [117-68]、Part 2 Q16–18 [117-69, 117-72, 117-75] 四題皆為 117 年最新實戰與讀圖考題）",
    "exam_trend": "本堂涵蓋 `20260907-1` 投影片與共筆 Part 1–2，117 年考題直接鎖定四大關鍵技術與判讀：① {{past:ECG-Gated CT}} 消除跳動假影使冠狀動脈輪廓清晰（`117-68` 讀圖），以及 {{past:Prospective vs Retrospective}} 劑量與心律不整適用比較；② {{past:MIP}} 取路徑最高 HU 值之計算（`117-75`）與 AIP / Curved MPR / Volume Rendering / SSD；③ CXR 心臟擴大定義 {{past:Cardiomegaly CT ratio > 0.50}}（`117-72` 讀圖）；④ {{past:Cardiac MRI}} 以 {{past:Late Enhancement（LGE）}}（10–15 分鐘「{{past:Slow-in, slow-out}}」亮起）鑑別心肌梗塞與心肌病變（`117-69`），且壞死 `< 50%` 厚度打通血管可恢復活性。"
  },
  "sections": [
    {
      "layout": "editorial_lead",
      "title": "課程總覽與零基礎導讀：如何替一顆「每秒跳動、還要閉氣」的心臟拍出清晰照片？",
      "subtitle": "從 Radon 反投影、64/320 排 Isotropic CT、心電圖同步（ECG-Gating），一路走到心臟 MRI 延遲顯影（LGE）",
      "source_ref": "PPT p.1–68｜共筆 Part 1 p.3–22 ＆ Part 2 p.23–38",
      "paragraphs": [
        "替靜止的腦袋或骨頭拍 CT 很容易，但心臟不但會隨著肺部呼吸上下位移，還會每秒收縮跳動。這堂課解釋放射科如何用兩大工程突破克服動態假影：第一是用「@@多排螺旋電腦斷層（Multi-slice / 320-row MDCT）@@」把整顆心臟 16 cm 塞進單次旋轉裡縮短閉氣時間；第二是用「@@心電圖同步（ECG Gating）@@」精準抓在心跳最穩定的舒張期瞬間凍結影像。",
        "拍出 3D 原石數據後，再依需求用 @@HU 調窗（Window Level / Width）@@與 @@AIP／MIP／Curved MPR／Volume Rendering@@ 後處理把冠狀動脈攤平。最後再進階對照「@@不看冠狀動脈、但專門精準看心肌功能、灌流與纖維化活性（LGE）的心臟 MRI@@」，把心血管影像工具的分工一次打通。"
      ],
      "bullets": [
        {
          "head": "CT 硬體與動態假影消除",
          "body": "分辨 `Slice`（軟體切面）vs `Detector`（硬體排數），掌握 @@Isotropic resolution@@ 與 =={{past:ECG Gating}}==（Prospective vs Retrospective）如何消除呼吸與心跳假影。",
          "exam": true
        },
        {
          "head": "HU 值調窗與後處理（AIP vs MIP）",
          "body": "記熟組織 HU 範圍，計算 =={{past:MIP（取最大值）}} vs AIP（取平均值）==，並認識 `Curved MPR`、`Volume Rendering` 與未打顯影劑即亮出血塊的物理原理（鐵離子）。",
          "exam": true
        },
        {
          "head": "17 分段、CT Ratio 與 Cardiac MRI",
          "body": "建立 LV 與冠狀動脈 `17-segment` 概念、記住 CXR 心肥大 {{past:CT ratio > 0.50}}，與 Cardiac MRI 的 @@First-pass perfusion@@ vs =={{past:Late Enhancement（LGE）}}== 活性預測（< 50% 可恢復）。",
          "exam": true
        }
      ],
      "exam_focus": "117 年最新四題與高頻觀念核心：\n1. {{past:ECG Gating}}（`117-68`）：消除跳動假影讓冠狀動脈清晰；@@Prospective@@ 劑量低但對心律不整敏感（適健檢），@@Retrospective@@ 掃全 R-R 劑量高但心律不整可用。\n2. {{past:MIP}}（`117-75`）：射線路徑取==最高 HU 值==（例 490 / 250 / -200 → **490 HU**），常用於 CTA 但會被鈣化蓋住血管；@@AIP@@ 取平均值受鈣化影響小。\n3. {{past:Cardiomegaly}}（`117-72`）：CXR 心胸比 `(a+b)/c > 0.50`（部分講義亦提 0.55，考題選項以 **0.50** 為標準答案）。\n4. {{past:Cardiac MRI LGE}}（`117-69`）：顯影劑在壞死／疤痕心肌呈「@@Slow-in, slow-out@@」，10–15 分鐘延遲相呈高訊號稱為 ==Late Enhancement==；壞死 `< 50%` 壁厚血管重建可恢復，並可區分缺血性（沿血管內膜側）vs 非缺血性（斑塊狀）。",
      "skip_scope": "1. 共筆註記老師快速帶過或跳過項目：`Chest frontal/lateral view` 連續掃描投影片、`Normal axial anatomy` 逐張血管追蹤、大張的 `Cardiac imaging modalities` 比較矩陣表，以及 `CXR 假性心擴大原因`（僅供參考）。\n2. 提醒：雖然 `CT ratio` 一頁標註老師跳過細講，但 `117-72` 實際考出了 `(a+b)/c > 0.50` 讀圖題，務必保留該公式！",
      "study_route": "先讀第 3–6 頁（p.3-6）暖身推理 Q36、CT 反投影重建（Radon transform）、Isotropic 切片與呼吸假影 → 第 7–9 頁（p.7-9）攻克 ECG-Gating（Pro vs Retro）與 HU/Window 調窗 → 第 10–12 頁（p.10-12）必考 MIP vs AIP 計算（117-75）與 SSD 虛擬血管鏡（114-24） → 第 13–15 頁（p.13-15）心臟切面、17-Segment 與 CT Ratio > 0.50 → 第 16–18 頁（p.16-18）Cardiac MRI LGE（<50% 可恢復）與五大影像工具總表 → 第 19 頁（p.19）總檢核＋9 題完整考古（已補齊 Part 3 全部 5 題！）。"
    },
    {
      "layout": "narrative_figure",
      "title": "心血管影像五大工具定位 ＆ 電腦斷層（CT）發明與重建原理",
      "subtitle": "Echo 看床邊瓣膜、CT 看冠狀動脈、MRI 看心肌組織、核醫看灌流——CT 如何把平面投影變成立體切面？",
      "source_ref": "PPT p.3, 16–18｜共筆 Part 1 p.3–4, 13",
      "prose": "心血管疾病影像學強調「依臨床問題與病人條件（輻射、顯影劑、心律不整、植入裝置、腎功能）選擇檢查」，並與病史、理學檢查、ECG 及檢驗數值互補。其中**缺血性心臟病（占 50%）**最常面臨「看解剖（CT）」與「看功能灌流（壓力超音波、MRI、核醫）」的搭配選擇。",
      "bullets": [
        {
          "head": "四大主力非侵入性影像分工（5 Key Points）",
          "body": "1. **超音波（Echo）**：@@第一線床邊檢查@@，最擅長評估心室收縮功能與瓣膜疾病。\n2. **電腦斷層（CT）**：強項為@@冠狀動脈解剖結構與鈣化積分（CAC）@@。\n3. **磁振造影（MRI）**：強項為@@心臟功能、心肌組織特徵（水腫/纖維化）與存活性（viability）@@（心肌病變／心衰竭首選）。\n4. **核醫學（SPECT / PET）**：評估@@心肌灌流與存活性@@；複雜先心病與介入前導圖則仰賴 CT / MRI。"
        },
        {
          "head": "CT / CAT 歷史與反投影數學（Back Projection）",
          "body": "CT 全名為 Computed (Axial) Tomography（又稱 CAT），由 ==Hounsfield 與 Cormack== 發明並共同獲 ==1979 年諾貝爾生醫獎==（早期僅能掃腦部）。其實早在 **1917 年 Radon** 就已數學證明投影重建（投影稱 Radon transform，反推原貌稱 ==Inverse Radon transform / Back Projection==），**1961 年 Oldendorf** 亦完成多角度旋轉仿體實驗——照射角度越多，反投影重建出的 2D 切面越清晰。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "臨床推理暖身題（Q36）與 CT 反投影重建（Radon Transform）",
      "subtitle": "培養九宮格鑑別思考，並看懂 Hounsfield & Cormack（1979 諾貝爾獎）怎麼重建影像",
      "source_ref": "PPT p.6, 16–18｜共筆 Part 3 p.39–41",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_17.jpg",
          "caption": "暖身案例 Q36（60 歲女性喘）：CXR 心窩下方可見 C 字型鈣化，CT 證實二尖瓣環鈣化（Mitral Annulus Calcification, MAC / CCMA），須鑑別心包鈣化（縮窄性心包膜炎 CP）與主動脈瓣鈣化（AS）。"
        },
        {
          "image": "lec_30_fig_18.jpg",
          "caption": "CT 重建核心數學（Radon Transform / Back-projection）：從 360° 不同角度取得投影線數值後反投影還原橫切面，1979 年獲諾貝爾生理醫學獎。"
        }
      ],
      "prose": "電腦斷層（CT）之所以能取代傳統重疊的 X 光片，關鍵在於==消除前後組織重疊==並賦予每個體素（voxel）精確的 X 光衰減值（HU）。從單切面 40 秒閉氣演進到 64 切（4 秒）與 320 切寬偵測器（16 cm 一次掃完一顆心臟），徹底解決了呼吸與心跳模糊問題。",
      "bullets": [
        {
          "head": "為什麼 CT 影像可以任意旋轉切冠狀／矢狀面不失真？",
          "body": "因為現代 multi-slice CT 做到 ==Isotropic voxel（等向性體素，如 1 × 1 × 1 mm 或 0.5 mm 立方體）==，三軸解析度完全相等！"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "Multi-slice CT 硬體演進、Isotropic 解析度與閉氣假影",
      "subtitle": "為什麼從單排 40 秒縮短到 64 排 4 秒這麼重要？16 cm 寬偵測器甚至可以在「一次心跳」內掃完整顆心臟",
      "source_ref": "PPT p.19–25｜共筆 Part 1 p.5–6, 13",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_1.jpg",
          "caption": "Isotropic（各向同性）vs Anisotropic 解析度：`1 × 1 × 5 mm` 的厚切片在冠狀面或矢狀面重組會模糊階梯化；`1 × 1 × 1 mm`（或現代 `0.5–0.625 mm`）三軸解析度相同，不管從正面、側面或斜切重組都一樣清晰不變形。"
        },
        {
          "image": "lec_30_fig_2.jpg",
          "caption": "排數越多、閉氣時間（Breath-hold duration）越短：掃 30 cm 胸腔，單排 5 mm 需閉氣 **40 秒**（極易產生雙層橫膈膜等呼吸假影），6 排需 22 秒，64 排僅需 **4 秒**即可完成！"
        }
      ],
      "panel_title": "單排 vs 多排螺旋 CT 核心規格",
      "prose": "CT 儀器從最早「一管一探頭對面 180° 停走式掃描」，進化到 360° 連續旋轉的單排螺旋 CT（Spiral / Helical CT），再到現今心臟科標配的多排多切面電腦斷層（Multi-slice / Multi-detector row CT, MDCT）。",
      "bullets": [
        {
          "head": "Slice（切）vs Detector（排）與 16 cm 全心覆蓋",
          "body": "**Slice** 指軟體產出的影像切面，**Detector** 指硬體偵測器排數（如 16、64、256、320 排，單排寬度約 `0.5–0.625 mm`）。例如 `0.5 mm × 320 排 = 160 mm（16 cm）` 或 `0.625 mm × 256 排 = 160 mm`，Z 軸總寬度足以包覆整顆心臟，轉一圈僅需 `0.23–0.42 秒`！平面解析度以 FOV `500 mm` / `512 × 512` 矩陣計算約 `1 × 1 mm`。"
        },
        {
          "head": "Isotropic（各向同性）與 Breathing Motion Artifacts",
          "body": "• **Isotropic**：XYZ 三軸解析度完全相等，做冠狀面（Coronal）、矢狀面（Sagittal）或彎曲血管 3D 重組時絕不失真。\n• **呼吸運動假影**：若病人閉氣不佳，CXR/CT 會出現@@多層雙影橫膈膜、模糊肺紋，甚至在胸骨柄（manubrium）出現階梯錯位而被誤判為胸骨柄骨折@@。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "等向性切片（Isotropic）vs 非等向性與呼吸假影",
      "subtitle": "切層越薄（0.5–1 mm），重建冠狀面與血管曲面越清晰、階梯假影消失",
      "source_ref": "PPT p.22, 24｜共筆 Part 3 p.41–42",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_19.jpg",
          "caption": "切片厚度比較：左 1×1×5 mm（非等向性，重建側面出現明顯階梯鋸齒模糊）vs 右 1×1×1 mm（等向性 Isotropic，各方向皆銳利）。"
        },
        {
          "image": "lec_30_fig_20.jpg",
          "caption": "呼吸運動假影（Breathing motion artifact）：掃描期間無法閉氣會造成橫膈膜雙重影與肺血管斷裂錯位，嚴重干擾診斷。"
        }
      ],
      "prose": "除了呼吸以外，心臟每秒跳動一次是更大挑戰！**心電圖同步（ECG-gating）**讓 CT 機器只抓心臟最靜止的舒張期（如 75% R-R interval）成像，消除冠狀動脈跳動糊影。",
      "bullets": [
        {
          "head": "Prospective vs Retrospective ECG-Gating 考前必記",
          "body": "• **Prospective（前瞻式）**：只在預設 R-R 時相開 X 光 → ==劑量極低==，但==對心律不整敏感==（適合健檢、心跳規則者）。\n• **Retrospective（回溯式）**：整個 R-R 週期連續開 X 光再挑最穩相位 → ==劑量高==，但==不怕心律不整==且可同時算 LVEF / 心臟動畫。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "心電圖同步電腦斷層（ECG-Gated CT）：Prospective vs Retrospective",
      "subtitle": "117-68 讀圖必考核心——抓準心跳 R-R 週期凍結冠狀動脈，並依心律是否規則選對同步模式",
      "source_ref": "PPT p.27–29｜共筆 Part 1 p.7, 13, 20",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_3.jpg",
          "caption": "ECG Gating 兩大模式比較：**Prospective（前瞻性）**僅在預定好的 R-R 區間（如 40% 收縮末期或 75% 舒張中期）瞬間開 X 光，輻射劑量低但怕心律不整；**Retrospective（回顧性）**整個 R-R 週期持續掃描再挑出最清楚的相位，心律不整也能看且可算動態功能，但輻射劑量高。"
        },
        {
          "image": "lec_30_fig_4.jpg",
          "caption": "Non-gated（模糊重影）vs ECG-gated（輪廓銳利）實戰對照：左／右圖分別呈現心跳運動假影與經過心電圖同步後冠狀動脈、瓣膜及主動脈壁清晰銳利的差異（直接對應 `117-68` 考題圖）。"
        }
      ],
      "panel_title": "Prospective vs Retrospective 臨床選擇鐵律",
      "prose": "心臟不斷收縮舒張，若不做心電圖同步（Non-gated），冠狀動脈邊緣會嚴重模糊甚至出現假性雙腔影（假主動脈剝離）。同步技術主要分為兩派：",
      "bullets": [
        {
          "head": "{{past:ECG Gating}} 核心用途（117-68 直接考題）",
          "body": "透過心電圖 R 波觸發或同步標記心跳相位，將掃描重建鎖定在心臟最靜止的時期，藉此=={{past:消除心跳運動假影}}（cardiac motion artifacts）==，使細小的冠狀動脈邊緣與升主動脈根部清晰銳利。",
          "exam": true
        },
        {
          "head": "Prospective（前瞻性）vs Retrospective（回顧性）比較",
          "body": "• **Prospective（預定時段觸發，如 75% R-R）**：輻射劑量低（Cardiac CT 約 3 mSv），但對心律不整極度敏感（@@Arrhythmia sensitive@@），需心跳慢且穩定，適合一般健康檢查。\n• **Retrospective（全 R-R 週期掃描後挑相位）**：輻射劑量高（約 12 mSv），但對心律不整不敏感（@@Arrhythmia insensitive@@），且能做出不同心搏相位的動態電影（評估心室功能），適合高度懷疑冠狀動脈阻塞、心律不整或心功能不佳患者。",
          "exam": false
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "ECG 同步成像實戰比較與質量密度—HU 線性曲線",
      "subtitle": "分辨哪張圖有做 Gating？並理解 HU 數值背後的物理線性意義",
      "source_ref": "PPT p.29, 32｜共筆 Part 3 p.42–43",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_21.jpg",
          "caption": "非同步（模糊雙影、右冠脈斷開）vs ECG 同步心臟 CT（冠狀動脈與主動脈瓣輪廓銳利清晰）。"
        },
        {
          "image": "lec_30_fig_22.jpg",
          "caption": "Hounsfield Unit（HU）與組織質量密度呈高度線性正相關：空氣 −1,000、肺 −700~−950、脂肪 −200~−50、水 0、非顯影軟組織 20–40、顯影血管 200–400、骨骼／鈣化 > 400 HU。"
        }
      ],
      "prose": "記熟兩組 CT 常用調窗（Window Level / Width）：**Soft tissue window（看縱膈與血管，如 L 73 / W 553）** vs **Lung window（看肺泡與氣管，如 L −700 / W 1200）**。",
      "bullets": [
        {
          "head": "Non-contrast CT（未打顯影劑）為何不可省？",
          "body": "未顯影高密度病灶（如急性 ==IMH 新月形壁內血腫==、急性血栓、鈣化斑塊）在打了顯影劑後容易被亮白的顯影劑掩蓋，因此主動脈急症標準流程一定要先掃一組 Non-contrast！"
        }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "CT Attenuation（HU 值）與 Window Level / Width 調窗原理",
      "subtitle": "水為 0 HU、空氣為 -1000 HU——為什麼放射科看肺部跟看軟組織要切換不同的窗寬（W）與窗位（L）？",
      "source_ref": "PPT p.30–32｜共筆 Part 1 p.8–9, 14",
      "headers": [
        "組織／介質",
        "Hounsfield Unit (HU) 範圍",
        "影像明暗與臨床意義",
        "調窗（Windowing）實戰原則"
      ],
      "rows": [
        [
          "==骨骼、鈣化、金屬==",
          "`> 400 HU`（基礎片提 > 300）",
          "阻擋最多 X 光、衰減最高，呈現最亮純白色",
          "注意冠狀動脈嚴重鈣化在 MIP 下容易產生光暈遮蓋管腔"
        ],
        [
          "==打顯影劑（Contrast）血管==",
          "`200 ～ 400 HU`",
          "高原子序碘劑灌注後呈明亮白色，與周圍脂肪對比鮮明",
          "CTA 主要觀察此區間，區分內腔血流與血管壁斑塊"
        ],
        [
          "打顯影劑軟組織 ／ 未顯影軟組織",
          "顯影 `40–100 HU` ／ 未顯影 `20–40 HU`",
          "呈現中度灰階（注意新鮮血塊因含 Fe，未打藥即可呈高密度）",
          "**Soft tissue window** 範例：`L 73, W 553`（可分辨心肌、血腫與脂肪）"
        ],
        [
          "==純水（Water）==",
          "`0 ～ 20 HU`（標準蒸餾水為 `0 HU`）",
          "HU 基準原點；密度呈正相關但非絕對線性關係，故稱衰減而非密度",
          "設定為 Window Level (L) 的組織在螢幕上會呈現中間灰色"
        ],
        [
          "脂肪（Fat）",
          "`-200 ～ -50 HU`",
          "負值偏黑（心包膜脂肪保護並襯托走在其間的冠狀動脈）",
          "冠狀動脈（+200~400）與心包膜脂肪（-200~-50）天然對比極強"
        ],
        [
          "==肺實質（Lung）== ／ ==空氣（Air）==",
          "肺 `-950 ～ -500 HU` ／ 空氣 `-1000 HU`",
          "X 光幾乎穿透到底，呈現最深黑色",
          "**Lung window** 範例：`L -700, W 1200`（高於窗口全白、低於窗口全黑）"
        ]
      ],
      "footer": {
        "kind": "basic",
        "title": "一句話搞懂 Window Level (L) 與 Window Width (W)",
        "body": "**Level (L)** 決定灰階的「中心點（平移座標軸）」；**Width (W)** 決定要展開多少 HU 範圍來顯示灰階對比（伸縮座標軸）——W 內部的組織層次分明，高於區間者一律全白、低於區間者一律全黑。"
      }
    },
    {
      "layout": "figure_study",
      "title": "CT 後處理關鍵技術：AIP vs MIP（117-75 必考計算）與 Curved MPR",
      "subtitle": "把 8 張 0.625 mm 疊成 5 mm 時，選「平均值（AIP）」還是選「最大值（MIP）」？遇上鈣化斑塊怎麼辦？",
      "source_ref": "PPT p.33–35｜共筆 Part 1 p.10–11, 14 & Part 2 Q18",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_5.jpg",
          "caption": "==AIP vs MIP 計算與結果對照==：若射線路徑穿過鈣化 `490/520`、顯影動脈 `250/300/350` 與脂肪 `-200/-150/-100`：**AIP** 取全體平均（有鈣化 `182.5 HU`、無鈣化 `75 HU`）；**MIP** 只取路徑最高值（有鈣化 `520 HU`、無鈣化 `350 HU`）。"
        },
        {
          "image": "lec_30_fig_6.jpg",
          "caption": "**Curved MIP / Curved MPR** 攤平重組：冠狀動脈（如 RCA）在體內是立體彎曲走行的，透過演算法追蹤中心線將整條曲管拉直攤平為單張 2D 圖像，右側可同步檢視每一段的垂直橫切面（RCA-XS）。"
        }
      ],
      "panel_title": "AIP vs MIP 優缺點與 Curved 重組",
      "prose": "將多張極薄切片疊厚觀察立體血管走向時，電腦提供兩種截然不同的投影演算法，在 117 年考題直接考出計算題：",
      "bullets": [
        {
          "head": "{{past:MIP（最大強度投影）}}",
          "body": "• **演算法**：在設定的切片厚度投影路徑上，只取出=={{past:最高的 HU 數值}}==作為最終像素值（例如 `117-75` 路徑含鈣化 490 HU、動脈 250 HU、脂肪 -200 HU → 答案為 ==490 HU==）。\n• **優點**：打顯影劑的血管亮度遠高於脂肪與軟組織，因此血管樹對比極清晰、枝節明顯，@@最常用於 CT 血管攝影（CTA）@@。\n• **缺點**：若管壁有高密度鈣化（> 400 HU），鈣化的超高白色會完全蓋住旁邊管腔，必須搭配 Curved MPR 或切看垂直橫斷面（cross-section）才能確認狹窄程度。",
          "exam": true
        },
        {
          "head": "AIP（Average Intensity Projection，平均強度投影）",
          "body": "• **演算法**：將投影範圍內所有體素的 HU 值取==算術平均==。\n• **優缺點**：優點是較不易被極端高值鈣化單方面主導遮蔽；缺點是血管亮度被周圍脂肪負值拉低，影像較模糊、血管與周圍組織對比不如 MIP 鮮明。"
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "3D 立體顯示（VR / SSD / Cinematic）與 Non-contrast CT 的重要價值",
      "subtitle": "不要只看打了顯影劑的彩色血管！沒打藥的 Non-contrast CT 其實靠血紅素裡的「鐵（Fe）」就能抓出血塊與鈣化",
      "source_ref": "PPT p.36–40｜共筆 Part 1 p.12, 14",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_30_fig_7.jpg",
          "caption": "Non-contrast CT（左）vs Contrast-enhanced CT（右）雙相對照：未打顯影劑前即可清楚看見主動脈壁鈣化點與高密度新鮮血塊（箭頭，因含鐵原子序較高）；打顯影劑後可精準鎖定破口滲漏處（箭頭），但過遠或無血流連通的血腫反而會被亮血管比對得相對暗淡而不易察覺。"
        }
      ],
      "prose": "除了 2D MPR 與 MIP，多排 CT 還可進行第三層次立體重建，臨床上同時搭配「未打藥（Non-contrast）」與「打藥（Contrast）」兩組影像互補判讀。",
      "bullets": [
        {
          "head": "三大 3D 重建顯示技術（對應第 31 堂 CT angioscopy 考題）",
          "body": "1. **Volume Rendering（VR）**：依照不同組織的 HU 值賦予不同顏色與透明度，呈現逼真的彩色立體血管與心臟外觀。\n2. **Shaded Surface Display（SSD）**：只顯示設定閾值表面介面（管腔內黑白、腔外另一色），可模擬「==血管內視鏡（CT angioscopy / virtual endoscopy）==」從血管內部看破口或瓣膜。\n3. **Cinematic Rendering**：引進皮克斯（PIXAR）動畫光線追蹤與散射技術，呈現如電影般極度立體逼真的光影質感。"
        },
        {
          "head": "為什麼 Non-contrast CT 絕不能省略？",
          "body": "新鮮出血或血腫（如主動脈壁內血腫 IMH、腦出血）富含血紅素中的==鐵離子（Fe）==，其原子序高於一般軟組織，因此在==未打顯影劑的 Non-contrast CT 上就會自然呈現白色高密度（箭頭處）==；另外動脈硬化鈣化在打顯影劑前也最容易與高密度對比劑區分，不會混淆為假性滲漏。",
          "exam": true
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "3D 重建技術：SSD（虛擬血管鏡）與 Cinematic Rendering",
      "subtitle": "114-24 考古必考：做 CT angioscopy（虛擬血管鏡）要用哪一種顯示法？答案是 SSD！",
      "source_ref": "PPT p.37–38｜共筆 Part 3 p.43–44",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_23.jpg",
          "caption": "Shaded Surface Display（SSD，陰影表面顯示）：只保留管壁表面介面（黑白二分），適合模擬虛擬血管鏡（CT angioscopy）或支氣管鏡（114-24 必考！）。"
        },
        {
          "image": "lec_30_fig_24.jpg",
          "caption": "Cinematic Rendering（CR，電影級渲染）：導入皮克斯（Pixar）光影追蹤技術，大幅提升複雜骨折與先天血管解剖的立體景深感。"
        }
      ],
      "prose": "比較三大強度投影後處理（117-75 考題！）：路徑上若有鈣化 490 HU、顯影血管 250 HU、脂肪 −200 HU——==MIP（Maximal）== 直接取最大 **490 HU**（凸顯血管但易被鈣化遮擋，所以須搭配 Curved MPR 看管腔）；==AIP（Average）== 取平均 **180 HU**；==MinIP（Minimal）== 取最小 **−200 HU**（適合看氣管肺氣腫）。",
      "bullets": [
        {
          "head": "Angioscopy vs Angiography 考古文字陷阱（114-24）",
          "body": "看到 **CT angioscopy（虛擬血管鏡）→ 選 SSD（Shaded surface display）**；看到 **CT angiography（血管攝影）→ 常用 MIP / VR / Curved MPR**！"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "心血管基礎解剖、標準心臟切面與左心室 17-Segment 模型",
      "subtitle": "共筆註記老師快速帶過影像解剖細節，重點抓住「2- / 3- / 4-chamber 切面邏輯」與「LV 17 分段定位」",
      "source_ref": "PPT p.41–52｜共筆 Part 2 p.23–27, 32",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_8.jpg",
          "caption": "心臟標準 CT / MRI 切面轉換序列：由身體橫斷面（Axial）依心軸傾斜切出 `2-chamber`（LA+LV）→ 垂直得 `Short-axis`（LV 甜甜圈）→ 經過 RV 壁切得 `4-chamber`（四腔室）→ 切向主動脈根部得 `3-chamber` 與主動脈瓣平面。"
        },
        {
          "image": "lec_30_fig_9.jpg",
          "caption": "左心室（LV）AHA 17-segment 牛眼圖模型（老師重點強調）：從心底到心尖切三層——Basal 6 區、Mid-cavity 6 區、Apical 4 區，加上最末端 Apex 1 區，合計 `6 + 6 + 4 + 1 = 17` 區。"
        }
      ],
      "panel_title": "心臟位置直覺與 17-Segment 定位法",
      "prose": "正常心臟斜躺於胸腔偏左側：正面看右心房在右緣、右心室偏正前方、左心室構成心尖與左緣；側面看最靠前貼胸骨的是右心室（RV）、最靠後貼食道的是左心房（LA）。在橫軸（Axial）影像由頭往腳追蹤，先看到主動脈弓三大分支（右頭臂、左總頸、左鎖骨下動脈）→ 主動脈弓 → 肺動脈幹分左右肺動脈 → 肺靜脈匯入左心房。",
      "bullets": [
        {
          "head": "左心室心肌 17 分段（AHA 17-Segment Model）",
          "body": "共筆重點整理特別指出：@@左心室心肌與冠狀動脈皆採 17 段定位法@@，便於心臟科、放射科與核醫科共同溝通缺血部位：\n• **Basal（心底部）**：分 6 份（anteroseptal, inferoseptal, anterior, inferior, anterolateral, inferolateral）。\n• **Mid-cavity（中段）**：同樣分 6 份。\n• **Apical（心尖前段）**：因周徑變小僅分 4 份（anterior, inferior, septal, lateral）。\n• **Apex（正心尖）**：獨立占 1 份 → 合計 **17 segments**。",
          "exam": true
        },
        {
          "head": "胸部正／側面與 Axial 連續切面逐張追蹤（課堂快速帶過，了解大意即可）",
          "body": "（共筆註記此部分老師多以連續動畫快速播放未細講）熟悉各切面中升主動脈、降主動脈、肺動脈與四腔室的相對前後左右位置即可。",
          "low_priority": true
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "標準心臟影像切面：四腔切面（4-Chamber）與兩腔切面（2-Chamber）",
      "subtitle": "所有超音波、CT 與 Cardiac MRI 都共用同一套心臟軸線切面語言",
      "source_ref": "PPT p.44–49｜共筆 Part 3 p.44–45",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_25.jpg",
          "caption": "4-Chamber View（四腔室切面）：同時看見 LA、LV、RA、RV 與二尖瓣／三尖瓣，評估心室大小比例與室中膈凹凸（如肺高壓 RV > LV）。"
        },
        {
          "image": "lec_30_fig_26.jpg",
          "caption": "2-Chamber View（垂直長軸／兩腔切面）：聚焦 LA 與 LV 前壁／下壁收縮功能，對應核醫 Vertical Long Axis。"
        }
      ],
      "prose": "搭配 **Short-axis（短軸切面，切出 AHA 17-segment 圓盤）** 與 **3-Chamber（含 LVOT 與主動脈瓣）**，就能完整覆蓋左心室全部心肌節段並對應三條冠狀動脈供應區（LAD / LCx / RCA）。",
      "bullets": [
        {
          "head": "左心室 17-Segment 與冠狀動脈分段（PPT p.51–54）",
          "body": "Basal 6 段＋Mid 6 段＋Apical 4 段＋Apex 1 段＝**17 segments**。注意 LCx 無中段命名（#11 直接跳至 #13）。"
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "冠狀動脈 AHA 17 分段 ＆ 胸部 X 光心臟大小評估（CT Ratio > 0.50）",
      "subtitle": "LCX 只有近端與遠端沒有中段；CXR 上心胸比 `(a+b)/c > 0.50` 即定義為 Cardiomegaly（117-72 原題）",
      "source_ref": "PPT p.53–57｜共筆 Part 2 p.28–29, 32, 36–37",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_30_fig_10.jpg",
          "caption": "冠狀動脈 AHA 17 分段示意圖：RCA 分 5 段（#1 prox, #2 mid, #3 dist, #4 RPDA, #16 PLV）；左主幹 LM（#5）；LAD 含 #6–8 及對角支 D1/D2（#9, #10）；LCX 無中段僅分 #11 prox、#13 dist、OM1/OM2（#12, #14）與 LPDA（#15），加上約 15% 人群有的 Ramus intermedius（#17）。"
        },
        {
          "image": "lec_30_fig_11.jpg",
          "caption": "{{past:胸部 X 光心臟大小（Cardiothoracic Ratio）}}量測（`117-72` 考題圖）：`CT ratio = (a + b) / c`，其中 `a` 為心臟右緣至中線最大距離、`b` 為心臟左緣至中線最大距離、`c` 為胸廓內緣最大橫徑。"
        }
      ],
      "prose": "胸部 X 光（CXR）是評估心臟病最基本快速的篩檢工具，臨床看五件事：肺血管紋理（肺水腫）、整體心臟大小（Cardiomegaly）、特定腔室擴大、大血管輪廓（升主動脈、主動脈弓 knob、肺動脈幹）以及鈣化（瓣膜、心包膜、心肌）。",
      "bullets": [
        {
          "head": "冠狀動脈 17 分段兩大結構特色",
          "body": "1. **LCX（左迴旋枝）沒有中段（mid）**：直接由 `11. LCX-prox` 接 `13. LCX-dist`，中間偶數編號留給鈍緣支 OM1（12）與 OM2（14）。\n2. **PDA（後降支）決定優勢循環**：多數人（右優勢）由 RCA 分出 `4. RPDA`；左優勢者則由 LCX 分出 `15. LPDA`；#17 為部分人介於 LAD 與 LCX 之間的 `Ramus intermedius`。"
        },
        {
          "head": "{{past:Cardiomegaly}} 定義：{{past:CT Ratio > 0.50}}（117-72 考題）",
          "body": "在標準站姿吸飽氣後前位（PA view）胸片上，以 `CT ratio = (a + b) / c` 計算：\n• **判讀標準**：超過 =={{past:0.50（50%）}}== 即診斷為心臟擴大（註：投影片標題雖曾印 `> 0.55`，但同頁公式明寫 `< 50%`，且 `117-72` 考題標準答案為 @@0.50@@）。",
          "exam": true
        },
        {
          "head": "非真正心臟病造成 CT Ratio 假性變大的原因（課堂帶過，僅供參考）",
          "body": "（共筆註記老師表示參考一下就跳過）包括技術因素（吸氣不足 poor inspiration、臥床前後位移動式攝影 portable AP view 因放大效應）與體型姿勢（懷孕、肥胖、平背症候群 straight back syndrome、漏斗胸 pectus excavatum）。",
          "low_priority": true
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "心臟磁振造影（Cardiac MRI）：灌流、延遲顯影（LGE）與活性評估",
      "subtitle": "117-69 必考圖表——記住梗塞心肌「Slow-in, slow-out」在 10–15 分鐘亮起，且壞死 < 50% 壁厚代表血管通了還能救！",
      "source_ref": "PPT p.59–67｜共筆 Part 2 p.29–32, 36",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_12.jpg",
          "caption": "{{past:Cardiac MRI 灌流與延遲顯影曲線}}（`117-69` 考題原圖）：注入 Gd 後，正常心肌「快進快出（Fast-in, fast-out）」；缺血或梗塞心肌呈「**Slow-in, slow-out**」——早期（10–30 sec, First-pass perfusion）因進得慢呈黑暗灌流缺損，到了 ==10–15 分鐘後（Late Enhancement）== 因疤痕組織滯留 Gd 而反轉發亮！"
        },
        {
          "image": "lec_30_fig_13.jpg",
          "caption": "Late Gadolinium Enhancement（LGE）鑑別心肌病變類型：白色亮區為疤痕（scar）、灰色為纖維化（fibrosis）。**缺血性（Ischemic scar）**沿冠狀動脈分布且由內膜（subendocardial）往外擴散；**非缺血性（如心肌炎、HCM、DCM、類澱粉沉積、ARVD）**呈不按血管分布的片狀或中層強化。"
        }
      ],
      "panel_title": "Cardiac MRI 最強項 vs 最弱項",
      "prose": "Cardiac MRI 無輻射且軟組織對比極高，不僅可做心臟功能與腔室容積（如圖 p.60 呈現肺高壓造成 RV 壓力負荷使心室中膈變平），更是評估心肌病變與心肌存活性的黃金標準；相對地，**冠狀動脈攝影（Coronary MRA）解析度不如 CT，因此看冠狀動脈請交給 Coronary CTA**！",
      "bullets": [
        {
          "head": "First-Pass Perfusion vs {{past:Late Enhancement（LGE）}}",
          "body": "• **First-Pass Perfusion（10–30 秒，早期相）**：正常心肌顯影劑快進而變亮；缺血或梗塞區域因血流進不去呈現@@暗黑灌流缺損（Early perfusion defect）@@。\n• **{{past:Late Enhancement}}（10–15 分鐘，延遲相）**：正常心肌顯影劑早已排出變黑（調整 Optimal TI `175–250 ms` 抑制正常心肌訊號），而梗塞疤痕區因細胞外間隙擴大與清除慢（{{past:Slow-in, slow-out}}），使 Gd 滯留出不去而在 T1WI 呈現==明亮白色強化==。",
          "exam": true
        },
        {
          "head": "預測血管重建（Revascularization）與缺血／非缺血鑑別",
          "body": "1. **存活性黃金指標**：心肌梗塞疤痕厚度 ==< 50% 心肌壁厚（wall thickness）== 時，打通冠狀動脈後心室壁收縮功能有機會恢復（recoverable wall motion）；若已超過 50% 透壁壞死則難以恢復。\n2. **缺血性 vs 非缺血性**：缺血性 LGE 必沿特定冠狀動脈支配區分布且@@由心內膜下（內側）開始@@；非缺血性（如心肌炎、HCM、類澱粉沉積）則呈片狀（patchy），不依血管走向且常位於心肌中層或心外膜下。",
          "exam": false
        },
        {
          "head": "Cardiac CT vs Cardiac MRI 綜合比較",
          "body": "• **Cardiac CT**：有輻射、顯影劑過敏約 1/100,000、檢查僅約 **10 分鐘**、空間解析度極高 → **冠狀動脈血管攝影（CTA）首選**。\n• **Cardiac MRI**：無輻射、併發症極低可忽略、檢查需 **60–90 分鐘**、空間解析度中高 → **心肌病變、心肌功能與存活性首選**。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "五大心血管影像工具評比原表 ＆ MRI 心肌病變 LGE 圖譜",
      "subtitle": "一張總表秒懂價錢、輻射、空間解析度；用 LGE 白色疤痕分布鑑別 6 種心肌病變",
      "source_ref": "PPT p.55, 65–67｜共筆 Part 3 p.45–46",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_30_fig_27.jpg",
          "caption": "五大心血管影像工具總比較表（CXR、Echo、MSCT、MRI、核醫、CAG）：從左心功能、冠脈狹窄、心肌活性、先天心病到空間／時間解析度與費用風險一次橫比。"
        },
        {
          "image": "lec_30_fig_28.jpg",
          "caption": "Cardiac MRI LGE 延遲顯影圖譜：缺血性疤痕（由心內膜下往外、沿血管分布）vs 非缺血性（HCM 肥厚區斑片、急性心肌炎心外膜下、ARVD、類澱粉瀰漫心內膜下、DCM 中層線狀）。"
        }
      ],
      "prose": "最後再確認一次 MRI 診斷心肌存活性（viability）的黃金數字：將 **Optimal TI 調在 175–250 ms** 把正常心肌壓成全黑後，延遲 10–15 分鐘觀察亮白色疤痕——若疤痕厚度 **< 50% 心肌壁厚**，代表打通血管後收縮力有機會恢復！",
      "bullets": [
        {
          "head": "核醫／CT／MRI 心肌活性與冠脈分工口訣",
          "body": "**冠狀動脈結構 → Coronary CTA；心肌病變／發炎／疤痕存活性 → Cardiac MRI（LGE）；功能性血流儲備與平衡缺血 → PET/SPECT**。"
        }
      ]
    },
    {
      "layout": "clinical_takeaways",
      "title": "考前最終檢核與記憶錨點",
      "subtitle": "20260907-1 Multi-slice CT、影像解剖與 Cardiac MRI 核心濃縮",
      "source_ref": "PPT p.1–68 ＆ 共筆 Part 1–2 重點整理",
      "take_homes": [
        {
          "head": "1. ECG-Gated CT（117-68 考題）",
          "body": "透過心電圖同步消除心跳假影；@@Prospective@@ 劑量低但對心律不整敏感（適健檢）；@@Retrospective@@ 全 R-R 掃描劑量高但心律不整不敏感（適高度懷疑阻塞或需看心功能）。",
          "exam": false
        },
        {
          "head": "2. HU 值與 MIP vs AIP（117-75 考題）",
          "body": "水 `0 HU`、空氣 `-1000`、脂肪 `-200~-50`、顯影血管 `200~400`、骨/鈣化 `> 400`；==MIP 取路徑最高 HU 值==（適 CTA，但易被鈣化遮蓋，須輔以 Curved MPR）；@@AIP 取平均值@@。"
        },
        {
          "head": "3. CXR CT Ratio（117-72 考題）與 17 分段",
          "body": "Cardiomegaly 標準定義為 `(a+b)/c > 0.50`；LV 心肌與冠狀動脈均分 @@17 segments@@（LCX 無中段，#11 直接跳 #13）。",
          "exam": false
        },
        {
          "head": "4. Cardiac MRI 延遲顯影 LGE（117-69 考題）",
          "body": "梗塞區呈 @@Slow-in, slow-out@@，==10–15 分鐘 Late Enhancement== 變亮；@@梗塞 < 50% 壁厚@@打通血管可恢復；缺血性由內膜下沿血管分布，非缺血性為片狀；**看心肌用 MRI、看冠狀動脈用 CT**。"
        }
      ],
      "mnemonic_title": "高頻記憶錨點與口訣",
      "mnemonics": "• **Gating 選用口訣**：「**Pro 省輻射怕亂跳（健檢用）；Retro 高劑量不怕亂跳（臨床懷疑阻塞用）**」。\n• **MIP 計算口訣**：「**Maximal = 只留最大那顆（鈣化 490 吃掉血管 250），Average = 全部加起來除**」。\n• **Cardiac MRI 活性口訣**：「**早期黑（沒血進來）、晚期白（疤痕出不去，Slow-in slow-out），白不到一半（<50%）通血管還有救！**」。\n• **CT vs MRI 分工**：「**血管（冠脈、主動脈）找 CT；心肉（功能、疤痕、心肌炎）找 MRI**」。"
    }
  ],
  "quizzes": [
    {
      "year": "117-75",
      "stem": "When using the Maximal Intensity Projection (MIP) post-processing technique on a pixel path containing calcium (490 HU), a contrast-enhanced artery (250 HU), and fat (-200 HU), what will the final pixel value be?",
      "options": [
        {
          "label": "(A)",
          "text": "490 HU",
          "correct": true,
          "explain": "正確。Maximal Intensity Projection（MIP）的定義是在投影射線經過的厚度範圍內，直接取「最高（最大）」的 HU 值代表該像素結果：max(490, 250, -200) = 490 HU（這也是為何嚴重鈣化會遮蔽其後方顯影血管的原因）。"
        },
        {
          "label": "(B)",
          "text": "250 HU",
          "correct": false,
          "explain": "250 HU 為顯影動脈本身的數值，但並非該路徑上的最大值（鈣化 490 HU 更高）。"
        },
        {
          "label": "(C)",
          "text": "180 HU",
          "correct": false,
          "explain": "180 HU 約為三者取平均 `(490 + 250 - 200) / 3 = 180 HU`，那是 Average Intensity Projection（AIP）的算法，不是 MIP。"
        },
        {
          "label": "(D)",
          "text": "-200 HU",
          "correct": false,
          "explain": "-200 HU 為路徑中的最小值（脂肪），對應的是 Minimum Intensity Projection（MinIP），而非 MIP。"
        }
      ],
      "takeaway": "MIP ＝ 取路徑最大值（490 HU）；AIP ＝ 取平均值（180 HU）；MinIP ＝ 取最小值（-200 HU）。"
    },
    {
      "year": "117-72",
      "stem": "According to the text accompanying this diagram, cardiomegaly (an enlarged heart) is diagnosed when the Cardiothoracic (CT) ratio, calculated as (a+b)/c, exceeds which value?",
      "images": [
        {
          "image": "lec_30_fig_16.jpg",
          "caption": "117-72 考題原圖：胸部 X 光心胸比量測示意，CT ratio = (a + b) / c"
        }
      ],
      "options": [
        {
          "label": "(A)",
          "text": "0.50",
          "correct": true,
          "explain": "正確。在標準吸氣良好 PA view 胸部 X 光片上，心臟最大橫徑（a+b）除以胸廓內徑（c）若大於 0.50（50%），即臨床定義為心臟擴大（Cardiomegaly；原投影片下方公式即明示 `CT ratio = a+b/c < 50%`）。"
        },
        {
          "label": "(B)",
          "text": "0.55",
          "correct": false,
          "explain": "雖然部分投影片文字曾出現 0.55，但臨床教科書與本題投影片標準公式（`< 50%`）及歷年國考／校內測驗標準答案皆以 **0.50** 為準。"
        },
        {
          "label": "(C)",
          "text": "0.65",
          "correct": false,
          "explain": "0.65 已屬極嚴重之巨大型心臟擴大，非正常上限切點。"
        },
        {
          "label": "(D)",
          "text": "0.45",
          "correct": false,
          "explain": "0.45 仍屬正常心胸比範圍內。"
        }
      ],
      "takeaway": "Cardiomegaly 標準定義：CT ratio = (a + b) / c > 0.50。"
    },
    {
      "year": "117-69",
      "stem": "This graph shows that after contrast administration, infarcted myocardium demonstrates a \"Slow-in, slow-out\" pattern, resulting in a high signal intensity 10–15 minutes later. What is this defining characteristic of infarcted tissue on cardiac MRI?",
      "images": [
        {
          "image": "lec_30_fig_15.jpg",
          "caption": "117-69 考題原圖：Cardiac MRI 注射 Gadolinium 後正常心肌（Fast-in, fast-out）與梗塞心肌（Slow-in, slow-out）訊號時間曲線及 10–15 分鐘延遲相影像"
        }
      ],
      "options": [
        {
          "label": "(A)",
          "text": "First-Pass Perfusion",
          "correct": false,
          "explain": "First-Pass Perfusion 是在注射顯影劑後極早期（10–30 秒）觀察血流灌注，此時梗塞／缺血區因「Slow-in」反而呈現「低訊號暗區（perfusion defect）」，不是 10–15 分鐘的高訊號。"
        },
        {
          "label": "(B)",
          "text": "T1 mapping",
          "correct": false,
          "explain": "T1 mapping 是定量測量心肌固有 T1 數值的成像技術，並非題幹曲線與圖中 10–15 分鐘所指之特徵名詞。"
        },
        {
          "label": "(C)",
          "text": "Optimal T1 suppression",
          "correct": false,
          "explain": "Optimal TI（Inversion Time, 175–250 ms）是為了把「正常心肌」訊號壓黑成背景，好讓病灶對比更清楚的操作設定，並非梗塞組織在 10–15 分鐘發亮的定義名稱。"
        },
        {
          "label": "(D)",
          "text": "Late Enhancement",
          "correct": true,
          "explain": "正確。梗塞疤痕組織因細胞外空間增大與血流清除緩慢，使 Gadolinium 滯留並在注射後 10–15 分鐘於 T1WI 呈現明亮高訊號，即稱為 **Late Enhancement**（Late Gadolinium Enhancement, LGE），圖片右側亦直接標示 `Late Enhancement, 10–15 min`。"
        }
      ],
      "takeaway": "Cardiac MRI：10–30 秒暗區 ＝ First-Pass Perfusion defect；10–15 分鐘亮區（Slow-in, slow-out）＝ **Late Enhancement（LGE）**。"
    },
    {
      "year": "117-68",
      "stem": "Observe the image on the right, which shows clear, well-defined coronary artery margins compared to the blurry image on the left. Which of the following techniques was most likely applied to the image on the right to overcome the motion artifacts caused by the beating heart?",
      "images": [
        {
          "image": "lec_30_fig_14.jpg",
          "caption": "117-68 考題原圖：左側為未同步之模糊心臟與冠狀動脈影像（motion artifact），右側冠狀動脈及主動脈壁輪廓極為清晰銳利"
        }
      ],
      "options": [
        {
          "label": "(A)",
          "text": "ECG Gating",
          "correct": true,
          "explain": "正確。克服心臟跳動產生運動假影（motion artifacts）、使冠狀動脈與主動脈根部輪廓銳利清晰的關鍵技術即為心電圖同步（**ECG Gating**）。"
        },
        {
          "label": "(B)",
          "text": "Isotropic resolution",
          "correct": false,
          "explain": "Isotropic resolution 解決的是「不同切面重組時（如 Coronal / Sagittal）三個軸向解析度一致不失真」的問題，無法單靠它凍結快速跳動的心臟。"
        },
        {
          "label": "(C)",
          "text": "Lung window setting",
          "correct": false,
          "explain": "Lung window 只是調整螢幕顯示的 HU 亮暗區間（L -700, W 1200）以利看肺泡與氣管，不會消除心臟跳動模糊。"
        },
        {
          "label": "(D)",
          "text": "Average Intensity projection (AIP)",
          "correct": false,
          "explain": "AIP 是把多張切片取平均值的後處理方式，反而會讓邊緣顯得較模糊，無法改善心跳運動假影。"
        }
      ],
      "takeaway": "心臟 CT 要消除心跳模糊假影（看清冠狀動脈或排除升主動脈假剝離）→ 必須使用 **ECG Gating**！"
    },
    {
      "year": "114-21、111-27、109、108s",
      "stem": "About ECG-gated coronary CTA, which one is CORRECT?",
      "options": [
        {
          "label": "(A)",
          "text": "There still has no sufficient data to do evidence-based medicine analysis for its cardiological practice",
          "correct": false,
          "explain": "錯誤。現代 Cardiac CT 對於偵測具血流動力學意義的冠狀動脈狹窄已具備充足實證，敏感度與特異度皆極高。"
        },
        {
          "label": "(B)",
          "text": "It can be used for diagnosis for acute chest pain, in case that ECG and cardiac enzyme are inconclusive",
          "correct": true,
          "explain": "正確。在急性胸痛但 ECG 與心肌酵素結果尚無定論（中低風險）時，冠狀動脈 CTA 是極佳的非侵入性排除與診斷工具。"
        },
        {
          "label": "(C)",
          "text": "It is technical demanding and successful rate is about 80% in clinical practice",
          "correct": false,
          "explain": "錯誤。64 切以上的 CTA 診斷成功率與陰性／陽性預測值已接近 100%，遠高於 80%。"
        },
        {
          "label": "(D)",
          "text": "Its best indication is for those typical symptomatic patients with high-risk of coronary artery disease",
          "correct": false,
          "explain": "錯誤。高風險且典型症狀患者（如明顯 ST 變化）應直接送心導管室（CAG/PCI）；CTA 最適合「中度風險（intermediate risk）」族群。"
        }
      ],
      "takeaway": "ECG-gated Coronary CTA 最佳適應症為「中度風險」或「胸痛但 ECG／心肌酵素無定論」者；高風險典型 STEMI 應直接送導管室。"
    },
    {
      "year": "114-22、111-29、109、108s",
      "stem": "About comparison of CT coronary angiography versus catheterized coronary angiography (CAG). Which one is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "CT can better evaluate the adaptive positive remodeling of coronary artery than CAG",
          "correct": false,
          "explain": "正確敘述。CAG 只能看到管腔內顯影劑（lumenogram），CT 可看見血管壁向外撐開的適應性正向重塑（adaptive positive remodeling）。"
        },
        {
          "label": "(B)",
          "text": "For predicting >50% coronary stenosis, coronary CTA has higher positive predict value (95%) and lower negative predict value (80%)",
          "correct": true,
          "explain": "錯誤（本題答案）。剛好寫反！Coronary CTA 最強的優勢是極高的「陰性預測值（NPV ≈ 97–99%，幾乎能百分百排除狹窄）」，陽性預測值則較低（可能因鈣化高估狹窄）。"
        },
        {
          "label": "(C)",
          "text": "CT can evaluate both of noncalcified plaque and calcified plaque",
          "correct": false,
          "explain": "正確敘述。CT 可同時依 HU 值評估鈣化斑塊（> 400 HU）與非鈣化／軟斑塊。"
        },
        {
          "label": "(D)",
          "text": "CT can evaluate the congenital anomaly better than CAG",
          "correct": false,
          "explain": "正確敘述。3D Multi-slice CT 能清楚呈現先天性冠狀動脈異常起源與空間走行，優於 2D 投影的 CAG。"
        }
      ],
      "takeaway": "Coronary CTA 強項是「高 NPV（排除神準）、看見管壁斑塊與正向重塑、評估先天異常」；PPV 較低（易受鈣化假影影響高估）。"
    },
    {
      "year": "112-14、111-31、109",
      "stem": "Indication of Coronary CTA, which is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "Asymptomatic, with diabetes, hypertension",
          "correct": false,
          "explain": "可考慮（中度心血管風險篩檢／鈣化評估）。"
        },
        {
          "label": "(B)",
          "text": "Suspected coronary artery fistula by echocardiography",
          "correct": false,
          "explain": "極佳適應症。冠狀動脈瘻管屬先天結構異常，CTA 3D 解剖解析度極佳。"
        },
        {
          "label": "(C)",
          "text": "Acute chest pain, ECG show ST elevation and troponin-I elevation",
          "correct": true,
          "explain": "錯誤（本題答案）。這是典型急性心肌梗塞（STEMI），分秒必爭須立刻啟動緊急心導管（Primary PCI）或溶栓急救，絕不可拖延去拍 CT！"
        },
        {
          "label": "(D)",
          "text": "Chest tightness, exercise ECG inconclusive",
          "correct": false,
          "explain": "標準適應症。運動心電圖結果不確定（equivocal/inconclusive）時最適合以 CTA 進一步排除。"
        }
      ],
      "takeaway": "STEMI（急性胸痛＋ST 上升＋Troponin 升高）絕對禁止浪費時間拍 Coronary CTA，直接送心導管！"
    },
    {
      "year": "113-26",
      "stem": "What is not present in this case?",
      "images": [
        {
          "image": "lec_30_fig_29.jpg",
          "caption": "113-26 考題原圖：冠狀動脈 CTA 斑塊橫切與縱切影像"
        }
      ],
      "options": [
        {
          "label": "(A)",
          "text": "Napkin ring sign",
          "correct": false,
          "explain": "影像中可見一環形高衰減亮圈包覆內部較暗低密度核心（napkin-ring sign，外環衰減高於鄰近斑塊且 ≤ 130 HU，屬高風險斑塊指標）。"
        },
        {
          "label": "(B)",
          "text": "Adaptive remodeling",
          "correct": false,
          "explain": "影像可見血管外緣向外膨大隆起的正向適應性重塑（positive/adaptive remodeling）。"
        },
        {
          "label": "(C)",
          "text": "Spotty calcification",
          "correct": false,
          "explain": "影像斑塊旁可見點狀微小亮白鈣化點（spotty calcification）。"
        },
        {
          "label": "(D)",
          "text": "Luminal stenosis > 70%",
          "correct": true,
          "explain": "正確（本題答案：未達 > 70%）。雖該斑塊具備 napkin-ring sign、正向重塑與點狀鈣化等易損斑塊高風險特徵，但依目測與授課老師回覆，管腔狹窄尚未超過 70%。"
        }
      ],
      "takeaway": "易損斑塊（HRP）高風險 CTA 四特徵：Positive remodeling、Low-attenuation plaque（< 30 HU）、Spotty calcification、Napkin-ring sign。"
    },
    {
      "year": "114-24",
      "stem": "What is the display method used for CT angioscopy?",
      "options": [
        {
          "label": "(A)",
          "text": "Maximal intensity projection (MIP)",
          "correct": false,
          "explain": "MIP 取路徑最大 HU 值，用於血管攝影（angiography）突顯顯影劑，不是虛擬血管鏡。"
        },
        {
          "label": "(B)",
          "text": "Minimal intensity projection (MinIP)",
          "correct": false,
          "explain": "MinIP 取最小值，用於呈現氣管與低密度空氣構造。"
        },
        {
          "label": "(C)",
          "text": "Shaded surface display (SSD)",
          "correct": true,
          "explain": "正確。Shaded surface display（SSD，陰影表面顯示）只呈現管腔表面邊界，能模擬虛擬內視鏡視角（CT angioscopy 虛擬血管鏡／bronchoscopy）。"
        },
        {
          "label": "(D)",
          "text": "Volume rendering (VR)",
          "correct": false,
          "explain": "VR 賦予不同 HU 色彩與透明度形成彩色 3D 外觀圖，用於整體解剖展示而非內部虛擬血管鏡。"
        }
      ],
      "takeaway": "看清楚題字是 angioscopy（虛擬血管鏡）→ 選 SSD！不是 angiography。"
    }
  ]
};
