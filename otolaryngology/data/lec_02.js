window.ENT_LECTURES["02"] = {
  "meta": {
    "id": "02",
    "code": "20260917",
    "title": "Otoneurology",
    "short_title": "前庭解剖與 Ewald's law、前庭動眼反射與眼震、頭暈病人臨床評估與 VNG/ENG/Caloric 檢查",
    "teacher": "丁冠中",
    "category": 1,
    "cat_label": "類別一｜耳鼻喉學・最不考古",
    "difficulty": 5,
    "recommended_years": "117（丁冠中）、114 臨床題組（丁冠中）；115／114 舊題型／≤113 僅供參考",
    "exam_trend": "Part 1 考前庭解剖、Ewald's law、VOR／眼震與四大周邊疾病臨床鑑別；Part 2 與往年差異極大，幾乎全部圍繞 Take Home Messages（病史、中樞 vs 周邊、VNG vs ENG、Caloric test COWS 與判讀）。"
  },
  "sections": [
    {
      "layout": "editorial_lead",
      "title": "Otoneurology 耳神經學",
      "subtitle": "20260917｜丁冠中醫師（臺北榮總耳科）｜前庭系統 × 頭暈鑑別 × VNG／Caloric Test",
      "source_ref": "共筆 p.1–45｜投影片 66 頁｜丁冠中醫師",
      "paragraphs": [
        "本堂課從@@內耳前庭解剖@@出發，串聯 @@Ewald's law@@、@@前庭動眼反射 (VOR)@@ 與@@眼震 (nystagmus)@@ 的生理機轉，再切入臨床最重要的頭暈評估（@@70% 靠病史@@）、中樞與周邊鑑別，以及前庭功能檢查（@@ENG vs. VNG@@、@@動眼評估@@、@@Caloric test@@）。",
        "老師今年大幅刪減各類內耳疾病的細節（保留黃色 2×2 鑑別表與病程曲線），把重心拉回{{prof:解剖與檢查判讀}}；所有未提或僅舊老師教過的細節均標記為低優先（灰字）供對照。"
      ],
      "bullets": [
        { "head": "授課與考古歸屬釐清", "body": "共筆 p.2 引用 116／117 共筆舊文稱「114 級教過一次」。比對題幹風格與選項後，確認 ==117-06～10== 與 ==114-08～10 (Part 1)、114-10～11 (Part 2)== 皆為丁冠中醫師命題（共 10 題）；115、114-17～21（同 111–113 舊題模板）及 ≤113 屬其他教師（標記「舊老師」）。" },
        { "head": "Part 1 核心主軸", "body": "前庭器官空間排列（{{past:與水平面夾 30 度}}）、Push-Pull 系統、{{prof:Ewald's law}}、{{prof:VOR}} 與快慢相定義，以及四大周邊疾病（BPPV、Menière's、VN、Labyrinthitis）臨床題鑑別。" },
        { "head": "Part 2 核心主軸", "body": "頭暈評估 {{prof:History (70%)}}、中樞 vs. 周邊頭暈與眼震 Red Flags、{{prof:ENG vs. VNG}}、VNG 動眼評估、Positioning vs. Positional 差異，以及{{prof:VNG 最有價值之測試}}——{{prof:Caloric test}}（COWS 與 UW/TES 判讀）。" }
      ],
      "exam_focus": "Take Home Messages 命中率極高：117 與 114 皆以臨床情境包裝 BPPV、Menière's、Labyrinthitis，並直接考出 ENG/VNG 比較與 Caloric test（仰躺抬頭 30°、COWS、UW 40% 判讀限制）。",
      "skip_scope": "耳蝸聽覺傳導細節、ABR 聽性腦幹反應、Romberg on foam、Fukuda stepping test、Head-shaking test、Optokinetic / Rotational chair / Posturography，以及舊共筆補充的內耳疾病細項（今年老師未細講，列為灰字低優先）。",
      "study_route": "p.3–6 解剖與毛細胞 → p.7–9 Ewald's law／VOR／神經核 → p.10–11 四大疾病與舊補充 → p.12–15 問診／中樞 vs 周邊／Red Flags／藥物 → p.16–18 ENG vs VNG／動眼評估 → p.19–22 Caloric Test／中樞徵象 → p.23 Take Home Messages。"
    },
    {
      "layout": "figure_study",
      "title": "一、前庭系統總覽與三半規管空間排列",
      "subtitle": "前庭（直線加速度／重力）× 三半規管（角加速度）",
      "source_ref": "共筆 p.3｜Slide 4–8",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_1.jpg", "caption": "圖 1：內耳前庭系統結構與 Utricle（水平）／Saccule（垂直）空間正交排列" },
        { "image": "lec_02_fig_2.jpg", "caption": "圖 2：俯視雙側迷路平面——同側三管彼此垂直，左側前半規管平行於右側後半規管" }
      ],
      "panel_title": "內耳前庭系統組成（CN VIII）",
      "prose": "內耳分為@@耳蝸 (cochlea)@@（負責聽覺，非本堂重點）與@@前庭系統 (vestibular apparatus)@@（負責平衡），由前庭神經與聽神經匯聚為第八對腦神經（CN VIII）。",
      "bullets": [
        { "head": "前庭 (Vestibule)＝耳石器官", "body": "感受{{prof:Linear acceleration}}、重力與頭位變化：\n- @@橢圓囊 (Utricle)@@：水平方向直線加速度\n- {{past:球囊 (Saccule)}}：{{past:垂直直線加速度}}\n- 兩者彼此@@互相垂直@@。", "exam": true },
        { "head": "三半規管 (Semicircular canals)", "body": "感受頭部{{prof:Angular acceleration}}（旋轉）：{{past:三半規管負責角加速度}}，包含上 (Superior/Anterior)、側／水平 (Horizontal/Lateral)、後 (Posterior) 三管。", "exam": true },
        { "head": "關鍵空間夾角", "body": "- 同側三條半規管彼此互相垂直（各管 X、Y、Z 軸）\n- 兩側水平半規管互相平行，且{{past:與水平面夾 30 度}}（並非水平！此角度決定 Caloric test 必須抬頭 30°）\n- @@前半規管平行於對側後半規管@@（構成 LARP / RALP 配對）", "exam": true },
        { "head": "耳蝸（低優先）", "body": "負責聽覺傳導，本堂課未涵蓋其解剖與生理細節。", "low_priority": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "二、Push-Pull 系統與內／外淋巴液離子組成",
      "subtitle": "雙側配對放大旋轉訊號 × 細胞內／外液離子對比",
      "source_ref": "共筆 p.3｜Slide 7–8",
      "fig_pos": "right",
      "figures": [
        { "image": "lec_02_fig_3.jpg", "caption": "圖 3：Push-Pull 系統與半規管夾角——水平半規管上傾 30°；R-PC 與 L-AC、L-PC 與 R-AC 兩兩平行配對" }
      ],
      "panel_title": "兩大基礎生理設計",
      "prose": "人體左右內耳成對運作，藉由@@相反方向的同步變化@@大幅提高轉頭偵測靈敏度，並以特殊的離子電位差驅動毛細胞去極化。",
      "bullets": [
        { "head": "Push-Pull system（推拉系統）", "body": "互相平行的成對半規管在轉頭時，一側受@@刺激（放電增加）@@，對側同步受@@抑制（放電減少）@@；大腦比較兩側差值，使神經訊號強度加倍且更穩定。", "exam": true },
        { "head": "壺腹 (Ampulla) 與頂帽 (Cupula)", "body": "每條半規管末端膨大為@@壺腹 (ampulla)@@，內含膠狀的@@頂帽 (cupula)@@，可隨內淋巴液流動擺動。", "exam": false },
        { "head": "內淋巴液 (Endolymph)", "body": "位於@@膜性迷路 (membranous labyrinth)@@ 內部；成分類似細胞內液：@@K⁺ 高、Na⁺ 低@@（舊老師考點：常拿來與外淋巴液互換出題）。", "exam": false },
        { "head": "外淋巴液 (Perilymph)", "body": "位於@@骨性迷路與膜性迷路之間@@；成分類似細胞外液／腦脊髓液：@@Na⁺ 高、K⁺ 低@@。", "exam": false }
      ],
      "callout": {
        "kind": "warning",
        "title": "易錯觀念提醒",
        "body": "水平半規管正常站立時!!與水平面夾 30 度（前高後低）!!，絕非與水平面平行（117-06 考過此陷阱選項）。"
      }
    },
    {
      "layout": "figure_study",
      "title": "三、感覺上皮：耳石膜 (Otoconia) 與壺腹頂帽 (Cupula)",
      "subtitle": "直線加速度靠碳酸鈣結晶慣性 × 旋轉靠內淋巴液推動膠狀膜",
      "source_ref": "共筆 p.4｜Slide 9–10",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_4.jpg", "caption": "圖 4：前庭囊斑 (Macula)——毛細胞上方覆蓋膠狀層與碳酸鈣耳石結晶 (Statoconia / Otoconia)" },
        { "image": "lec_02_fig_5.jpg", "caption": "圖 5：半規管壺腹內頂帽 (Cupula) 縱切——膠狀體完全橫跨壺腹腔並附著於壺腹壁" }
      ],
      "panel_title": "感覺上皮比較",
      "bullets": [
        { "head": "Macula sacculi / utriculi", "body": "分別位於 @@Saccule@@ 與 @@Utricle@@。內淋巴液流動或重力變化 → {{past:耳石}}（@@Otoconia@@，碳酸鈣結晶）移動 → 膠狀層位移 → 彎曲毛細胞纖毛產生訊號。", "exam": true },
        { "head": "Cristae ampullaris（壺腹嵴）", "body": "位於三條@@半規管壺腹@@內。轉頭時內淋巴液因慣性流動 → 膠狀的 @@Cupula@@ 擺動 → 刺激毛細胞。注意：!!半規管內正常不含耳石!!（117-06 陷阱）。", "exam": true },
        { "head": "基質成分與暗細胞（細節補充）", "body": "耳石具蛋白質核心（otogelin、α/β-tectorin、ceacam 16）；Cupula 主要蛋白為 otogelin；周邊 @@Dark cells@@ 負責離子轉運維持內淋巴液高鉀環境。", "low_priority": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "四、毛細胞去極化機轉與纖毛極性方向",
      "subtitle": "Stereocilia 往 Kinocilium 擺動＝去極化興奮（理解 Ewald's law 的鑰匙）",
      "source_ref": "共筆 p.4｜Slide 11–12",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_6.jpg", "caption": "圖 6：毛細胞機械傳導——纖毛束往 Kinocilium 側彎曲 → MET (K⁺) 通道開啟 → 去極化與動作電位頻率增加" },
        { "image": "lec_02_fig_7.jpg", "caption": "圖 7：各感覺上皮之 Kinocilium 極性與 Striola 分布——決定興奮性內淋巴液流動方向" }
      ],
      "panel_title": "從機械彎曲到神經放電",
      "bullets": [
        { "head": "兩類纖毛", "body": "@@動纖毛 (Kinocilium)@@ 較長（單根，決定方向極性）；@@靜纖毛 (Stereocilia)@@ 較短（成排階梯狀）。" },
        { "head": "興奮機轉（去極化）", "body": "內淋巴液推動 @@Stereocilia 往 Kinocilium 擺動@@ → 毛細胞頂端機械閘控 K⁺ 通道開啟 → 內淋巴液高 K⁺ 流入 → 毛細胞@@去極化@@ → 神經傳導物質釋放與放電頻率增加；反向擺動則過極化抑制。", "exam": true },
        { "head": "關鍵解剖差異（推導 Ewald's law）", "body": "- @@水平半規管@@：Kinocilium 朝向@@橢圓囊 (utricle / 壺腹口內側)@@，因此內淋巴液@@流向壺腹 (ampullopetal)@@ 時興奮。\n- @@上、後半規管（垂直）@@：Kinocilium 朝向相反側（遠離 utricle），因此@@遠離壺腹 (ampullofugal)@@ 時興奮。\n- @@Utricle / Saccule@@：以中央微線 @@Striola@@ 為界，兩側纖毛極性相反，可偵測雙向直線加速度。", "exam": true }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "五、Ewald's Law 三大定律與眼震 (Nystagmus) 定義",
      "subtitle": "記熟「水平向壺腹強、垂直離壺腹強」＋「快相即眼震方向」",
      "source_ref": "共筆 p.5｜Slide 14–15",
      "headers": ["項目", "核心規則", "臨床／考題應用"],
      "rows": [
        [
          "Ewald's 1st Law",
          "眼震方向（平面）與受刺激的半規管@@平行@@。",
          "水平半規管受刺激 → 水平眼震；後半規管 BPPV → 向上旋轉眼震。"
        ],
        [
          "Ewald's 2nd Law",
          "{{prof:水平半規管}}：內淋巴液{{prof:流向壺腹 (ampullopetal)}}產生較強@@刺激訊號@@；遠離壺腹則抑制。",
          "解釋 Caloric test 灌熱水（ampullopetal → 同側興奮）為何快相指向灌水耳（COWS）。"
        ],
        [
          "Ewald's 3rd Law",
          "@@垂直半規管（上、後）@@：內淋巴液@@遠離壺腹 (ampullofugal)@@ 產生較強刺激訊號（與 2nd law 相反）。",
          "與 2nd law 互為反面，背一條即可反推另一條。"
        ],
        [
          "眼震：慢相 (Slow phase)",
          "眼球緩慢飄向一側，為@@第一階段@@／{{prof:病理性 (pathologic)}}。",
          "由前庭訊號不對稱直接驅動；慢相速度 (SPV) 代表病灶強度。"
        ],
        [
          "眼震：快相 (Rapid phase)",
          "大腦代償性將視線拉回的急跳，為@@第二階段／中樞修正@@；{{prof:快相定義為眼震方向}}。",
          "肉眼較易觀察到的跳動方向；如「左向眼震」即快相向左跳。"
        ],
        [
          "生理性 vs 病理性（帶過）",
          "生理性：轉頭、溫差刺激誘發之正常反應。病理性：前庭神經炎等非正常放電。",
          "舊老師考點：溫差眼震屬生理性眼震；自發／注視／頭位眼震屬病理性。"
        ]
      ],
      "footer": {
        "kind": "mnemonic",
        "title": "眼震方向一句話口訣",
        "body": "@@慢相是病灶拖過去（真正出問題），快相是大腦救回來（定義為眼震方向）@@。VOR 與 Caloric 推導務必先找「慢相往哪邊」，再反方向得出「眼震方向（快相）」。"
      }
    },
    {
      "layout": "figure_study",
      "title": "六、前庭動眼反射 (VOR) 神經迴路與三大中樞反射",
      "subtitle": "頭左轉 → 雙眼等角右移，把影像釘死在視網膜黃斑部",
      "source_ref": "共筆 p.5–6｜Slide 16–18",
      "fig_pos": "right",
      "figures": [
        { "image": "lec_02_fig_8.jpg", "caption": "圖 8：水平 VOR 路徑（以頭左轉為例）：左水平半規管 ampullopetal(+) → 左前庭核(+) → 興奮左 CN III（左內直肌）與右 CN VI（右外直肌）→ 雙眼向右轉" }
      ],
      "panel_title": "Central Vestibular Pathways",
      "prose": "@@VOR (Vestibulo-ocular reflex)@@ 是手機「防手震」的生理原型：{{prof:維持視覺穩定與聚焦}}（無論正常人或病人 VOR 都存在，只是病變時兩側失衡產生眼震）。",
      "bullets": [
        { "head": "頭向左轉的完整迴路", "body": "1. 內淋巴液因慣性相對@@向右流@@ → 左水平半規管為 @@ampullopetal（刺激＋）@@；右管 ampullofugal（抑制－）。\n2. 左前庭核興奮 → 經 MLF 興奮@@同側（左）CN III（內直肌）@@與@@對側（右）CN VI（外直肌）@@。\n3. 雙眼同步@@向右移動@@（同時抑制左外直肌與右內直肌）。", "exam": true },
        { "head": "實戰套用：左側前庭神經炎", "body": "- @@急性刺激期（4 小時內）@@：左側異常放電↑ → 慢相向右 → 快相（眼震）@@指向患側（左）@@。\n- @@破壞期（4 小時後）@@：左側功能減弱，健側（右）相對興奮 → 慢相向左 → 快相（眼震）@@遠離患側（右）@@。", "exam": true },
        { "head": "其他兩條中樞反射", "body": "- @@前庭脊髓反射 (VSR)@@：控制脊椎與四肢肌肉，維持步態與姿勢穩定。\n- @@前庭自主神經反射 (Vestibulo-vegetative reflex)@@：連結迷走神經，造成頭暈病人@@嚴重噁心、嘔吐@@。" }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "七、周邊神經投射與維持平衡三大系統",
      "subtitle": "上前庭神經 (Caloric test) vs 下前庭神經 (C-VEMP) × 平衡三輸入",
      "source_ref": "共筆 p.7｜Slide 19–20",
      "headers": ["系統／分類", "支配構造／組成", "對應檢查／臨床意義"],
      "rows": [
        [
          "上前庭神經\n(Superior Vestibular N.)",
          "@@水平半規管 (HSCC)@@、前半規管 (ASCC)、橢圓囊斑 (Utricular macula)",
          "{{prof:Caloric test}} 主要測試此分支（精確說是刺激水平半規管）"
        ],
        [
          "下前庭神經\n(Inferior Vestibular N.)",
          "@@後半規管 (PSCC)@@、球囊斑 (Saccular macula)",
          "@@C-VEMP@@ 評估球囊與下前庭神經；聽神經瘤多源於此支（舊老師補充）"
        ],
        [
          "腦幹前庭神經核複合體\n(Vestibular Nuclear Complex)",
          "包含四大核：上核 (Superior)、外側核 (Lateral)、內側核 (Medial)、下核／降核 (Descending)",
          "整合前庭輸入，向下發送 VSR、向上發送 VOR"
        ],
        [
          "平衡三大輸入 (Input)",
          "1. @@視覺 (Vision)@@\n2. @@體感覺／本體感覺 (Somatosensory)@@\n3. @@內耳前庭 (Inner ear)@@",
          "失去 1 個尚可代償（如閉眼站立）；!!失去 2 個即嚴重失衡!!（例：夜間飛行員迷航——缺視覺標的＋機艙內缺本體感覺）"
        ],
        [
          "平衡中央整合與輸出",
          "中央：腦幹、小腦。\n輸出：@@Oculomotor (VOR)@@、@@Gait / Movement (VSR)@@",
          "臨床評估眼球運動（VOR）與步態平衡（VSR）"
        ]
      ]
    },
    {
      "layout": "figure_study",
      "title": "八、四大常見周邊前庭疾病鑑別（老師黃色 2×2 圖）",
      "subtitle": "先問「有無聽損」，再問「陣發還是持續」——秒解 80% 內耳頭暈",
      "source_ref": "共筆 p.8–9｜Slide 22",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_9.jpg", "caption": "圖 9：老師重點黃色 2×2 表——聽力損失 (±) × 頭暈型態 (陣發 Episodic vs 持續 Persistent)" },
        { "image": "lec_02_fig_10.jpg", "caption": "圖 10：病程強度曲線——VN 一開始劇烈數天～數週恢復；Menière's 反覆發作；BPPV 極短陣發" }
      ],
      "panel_title": "四大核心疾病速記（必記）",
      "prose": "內耳疾病佔頭暈門診約 @@80%@@。老師上課強調這張黃色 2×2 表與病程曲線四個疾病都要記熟：",
      "bullets": [
        { "head": "BPPV（聽損 － ／陣發）", "body": "{{past:耳石}}脫落進半規管（@@九成在後半規管@@）。{{past:躺下睡覺那一刻}}天旋地轉數秒至 <1 分鐘，只能坐著睡；治療首選{{past:Epley maneuver}}（{{past:Dix-Hallpike maneuver}} 用於診斷）。", "exam": true },
        { "head": "前庭神經炎 VN（聽損 － ／持續）", "body": "病毒或血管因素致急性持續眩暈、噁心嘔吐，但!!無聽力損失!!。前 1–2 天極嚴重，1–2 週漸癒；可給{{past:口服類固醇}}（{{past:Prednisolone}}）與止暈藥。", "exam": true },
        { "head": "梅尼爾氏症 Menière's（聽損 ＋ ／陣發）", "body": "內淋巴水腫造成@@反覆發作@@眩暈，合併{{past:耳悶與耳鳴}}及{{past:低頻聽損}}（117-07/08 考過）。急性期用類固醇、生活衛教、前庭復健或{{past:口服利尿劑}}；!!絕非耳石復位術!!。", "exam": true },
        { "head": "迷路炎 Labyrinthitis（聽損 ＋ ／持續）", "body": "類似 VN 的急性持續眩暈，但!!合併聽損與耳鳴!!（114-10 考過）。以{{past:口服類固醇}}與症狀治療為主；非緊急內淋巴囊手術。", "exam": true },
        { "head": "其他提及疾病", "body": "@@前庭型偏頭痛 (VM)@@（中年女性、偏頭痛／耳悶）、@@上半規管裂隙症 (SSCD)@@（骨缺損致怕吵／吹耳氣頭暈）、聽神經瘤與耳毒性藥物。" }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "九、舊老師補充：內耳疾病細節比較（今年已大幅刪減）",
      "subtitle": "以下灰字為去年共筆補充與舊老師考點，丁冠中醫師今年幾乎未細講，僅供刷舊考古對照",
      "source_ref": "共筆 p.9–11（原稿灰字區塊）",
      "headers": ["疾病（舊老師考點）", "機轉與典型特徵", "診斷與處置重點"],
      "rows": [
        [
          "梅尼爾氏症（舊老師考點）\nMenière's disease",
          "40–60 歲女性多；內淋巴水腫 (endolymphatic hydrops)。臨床三聯徵：反覆眩暈（≥2 次、20 分～12 小時）、浮動低中頻感音聽損（階梯式退化）、耳悶耳鳴。",
          "排除法診斷；低鹽飲食、避咖啡因巧克力菸酒；急性期類固醇、嚴重長期低劑量利尿劑（舊題常考「外淋巴水腫」為錯）。"
        ],
        [
          "BPPV（舊老師考點）\n耳石脫落症",
          "最常見（40%）：後半規管 90%（latency 5–20s，向上旋轉眼震）、水平 6–8%（0–3s，水平向地性）、上 <1%。無聽損無複視。",
          "Canalolithiasis 較常見（Cupulolithiasis 黏附頂帽）。Dix-Hallpike 診斷前後管 → Epley 復位回 Utricle；Supine rolling 診斷水平管 → BBQ 復位。"
        ],
        [
          "前庭神經炎 VN（舊老師考點）",
          "感冒前驅（HSV-1 潛伏活化），多侵犯上前庭神經（約 1/3 繼發後半規管 BPPV）。意識清楚、無聽損。",
          "類固醇與前庭抑制劑；若伴聽損則為迷路炎 (Labyrinthitis)。"
        ],
        [
          "前庭型偏頭痛 VM（舊老師考點）",
          "40–60 歲女性多，約 25% 偏頭痛患者有 VM。鈣離子通道／三叉血管失調；伴頭痛、怕光怕吵、視覺預兆。",
          "避發酵食物（紅酒、起司、巧克力）、調節壓力與作息。"
        ],
        [
          "上半規管裂隙症 SSCD（舊老師考點）",
          "第三窗效應：上半規管骨變薄缺損。傳導性聽損、自聽增強（聽到眼球轉動／脈搏）、Tullio phenomenon（大聲頭暈）、Hennebert sign（耳壓頭暈）。",
          "顳骨 CT scan 診斷；手術修補缺損 (trans-mastoid obliteration)。"
        ],
        [
          "外淋巴瘻管（舊老師考點）\nPerilymph fistula",
          "圓窗／卵圓窗受損（顳骨骨折、鐙骨手術、膽脂瘤），陣發眩暈＋感音聽損。",
          "Hennebert's sign、耳膜抽吸測 beta-2 transferrin (CSF)、CT 見內耳積氣。"
        ]
      ],
      "footer": {
        "kind": "tip",
        "title": "閱讀優先度提醒",
        "body": "本頁屬今年老師刪減的舊共筆補充（低優先／舊老師考點）。時間緊迫時，先掌握上一頁黃色 2×2 表與病程曲線即可應付丁冠中醫師的臨床題。"
      }
    },
    {
      "layout": "contrast_columns",
      "title": "十、頭暈病人評估：70% 靠病史與四大表現分類",
      "subtitle": "Part 2 核心起手式——先分類頭暈「長什麼樣子」，不要急著開檢查",
      "source_ref": "共筆 p.23｜Slide 23–24",
      "columns": [
        {
          "title": "評估比重（Joel Goebel）",
          "prose": "門診頭暈診斷的黃金比例：",
          "bullets": [
            { "head": "{{prof:History (70%)}}", "body": "病史詢問是最關鍵、決定診斷方向的步驟。" },
            { "head": "Physical Exam (10–20%)", "body": "重點在眼震觀察、神經學檢查與床邊位置試驗。" },
            { "head": "Laboratory tests (10–20%)", "body": "VNG、聽力圖與影像學只用於輔助與排除中樞病灶，@@不能取代問診@@。" }
          ]
        },
        {
          "title": "頭暈四大臨床表現",
          "prose": "聽到「頭暈」務必追問病人實際感覺：",
          "bullets": [
            { "head": "True Vertigo（真性眩暈）", "body": "@@天旋地轉 (spinning sensation)@@。多為周邊前庭與路徑失調（VN、Labyrinthitis、Menière's、BPPV）。" },
            { "head": "Dysequilibrium（失衡感）", "body": "像踩在海綿墊或坐船上不穩；見於本體感覺失調、肌無力、小腦疾病或前庭代償不良後遺症。" },
            { "head": "Presyncope（瀕臨暈厥）", "body": "突然眼前一黑、快要暈倒；導因@@腦部灌流不足@@（心因性、姿勢性低血壓、藥物、癲癇）。" },
            { "head": "Non-specific（非特異性）", "body": "講不出明確感覺；常見於藥物副作用或心因性（焦慮症、過度換氣症候群）。" }
          ]
        }
      ],
      "footer": {
        "kind": "tip",
        "title": "臨床直覺",
        "body": "在問診第一步就區分 @@Vertigo（旋轉）@@ 與 @@Dizziness（不穩／快暈倒）@@，能立刻把鑑別診斷縮減一半。"
      }
    },
    {
      "layout": "figure_study",
      "title": "十一、中樞性 vs. 周邊性頭暈與眼震（致命鑑別！）",
      "subtitle": "會改變方向、純垂直、不被注視抑制——通通懷疑中樞病灶",
      "source_ref": "共筆 p.23–24｜Slide 25–26（Table 167.1 & 167.2）",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_11.jpg", "caption": "圖 11：Table 167.1——中樞性與周邊性頭暈的五大臨床特徵比較" },
        { "image": "lec_02_fig_12.jpg", "caption": "圖 12：Table 167.2——中樞性與周邊性眼震的五大核心差異" }
      ],
      "panel_title": "老師課堂特別強調的判別點",
      "bullets": [
        { "head": "頭暈症狀（Peripheral vs Central）", "body": "- 噁心嘔吐：周邊@@非常嚴重@@（迷走反射）vs 中樞中度。\n- 行走能力：周邊不穩但可走 vs !!中樞幾乎無法走路!!（警覺腦出血／中風！）。\n- 聽損：周邊常見 vs 中樞少見（!!除非 AICA 阻塞!!，影響耳蝸供血，可能雙側）。\n- 局部神經徵象：周邊少見 vs !!中樞常見!!（偏癱、複視等）。\n- 自律神經症狀（冒冷汗蒼白）：周邊明顯。", "exam": true },
        { "head": "眼震三大鐵則（中樞警訊）", "body": "1. @@眼震類型@@：周邊為水平／水平旋轉；!!純垂直或純旋轉!!需懷疑中樞。\n2. @@注視抑制 (Fixation)@@：周邊@@會被注視抑制@@（怒瞪單點改善）；!!中樞不被注視抑制!!。\n3. @@方向性 (Alexander's law)@@：周邊固定單向，朝快相看眼震增強；!!只要出現方向改變 (direction-changing)，一定是中樞性!!。", "exam": true },
        { "head": "頭位變換眼震 (Positional nystagmus)", "body": "周邊具有 @@Latency（潛伏期）@@、@@Fatigue（疲乏性）@@且持續 @@< 1 分鐘@@；中樞則無潛伏期、不疲乏，常合併追視 (pursuit)／跳視 (saccade) 異常。", "exam": true }
      ]
    },
    {
      "layout": "criteria_checklist",
      "title": "十二、頭暈 Red Flags 與 Step-by-Step 問診七步驟",
      "subtitle": "急診與門診必問——寧可多抓中風，不可漏看「奇怪的暈」",
      "source_ref": "共筆 p.24–26｜Slide 27–35",
      "criteria_meta": "出現任一 Red Flag → 優先排除非前庭／中樞致命病因（如中風、腫瘤、出血）",
      "bullets": [
        { "head": "Red Flag 紅旗警訊", "body": "1. !!生命徵象不穩定!!（如血壓極高 → 注意腦出血／缺血）\n2. !!局部神經學症狀!!（半邊偏癱、無力）\n3. !!持續且惡化的眩暈或失衡!!（周邊會漸漸代償改善，中樞不會）\n4. !!非典型眼震!!（垂直眼震、方向改變眼震）\n5. 嚴重頭痛，特別是清晨剛醒時（IICP）\n6. 其他腦神經／小腦異常：複視 (diplopia)、構音障礙 (dysarthria)、共濟失調 (ataxia)、視乳頭水腫 (papilloedema)、顏面神經麻痺（中樞僅下半臉）\n7. {{prof:任何覺得奇怪的眩暈（神奇的第六感）}}", "exam": true },
        { "head": "Step 1–3：性質、時間與次數", "body": "- @@1. True vertigo or dizziness?@@ 天旋地轉還是不穩？\n- @@2. Duration?@@ 秒（BPPV <1 min）、分（VBI/TIA 3–4 min）、20 分～數小時（Menière's）、數天（VN）、不定（VM）。\n- @@3. Single or multiple?@@ 單次（VN、外傷、中風、迷路炎）vs 反覆（BPPV、Menière's、Migraine、SSCD、恐慌）。" },
        { "head": "Step 4：誘發因子 (Precipitating)", "body": "- 頭部位置改變（躺下／翻身）：@@BPPV@@\n- 快速站起來：姿勢性低血壓\n- 轉頭／頸部伸展：椎底動脈循環不全 (VBI)／Bow hunter's syndrome\n- 壓力改變或大聲噪音：外淋巴瘻管、@@SSCD@@" },
        { "head": "Step 5–7：伴隨症狀、共病與用藥", "body": "- @@5. 伴隨症狀@@：浮動聽損＋耳悶（Menière's）；突發聽損（迷路炎、雙側中風）；頭痛怕光怕吵（Vestibular migraine）。\n- @@6. 其他病史@@：神經／精神疾病、耳科手術史、家族史（BPPV 風險 5 倍、Menière's、偏頭痛）、DM。\n- @@7. 目前用藥@@：耳毒性藥物與各類降壓／中樞藥物。" }
      ],
      "trap": {
        "title": "114-10 臨床陷阱",
        "body": "年輕病人（30 歲）突然頭暈合併單耳耳鳴聽損，!!絕不能因為年紀輕就排除中樞性眩暈!!，仍需檢查神經學徵象並警惕 AICA 阻塞或中樞病灶。"
      }
    },
    {
      "layout": "figure_study",
      "title": "十三、藥物性頭暈機轉與常見病因總覽",
      "subtitle": "三大致暈藥群（耳毒性、降血流、中樞神經）",
      "source_ref": "共筆 p.26–27｜Slide 36–37（Table 165.2）",
      "fig_pos": "right",
      "figures": [
        { "image": "lec_02_fig_13.jpg", "caption": "圖 13：Table 165.2——可能造成頭暈與耳毒性的三大藥物類別、機轉與臨床症狀" }
      ],
      "panel_title": "用藥與 >90% 常見病因",
      "bullets": [
        { "head": "Ototoxic（耳毒性藥物）", "body": "- @@Aminoglycosides@@（Gentamicin 等）與 @@Cisplatin@@：不可逆破壞前庭第一型毛細胞與耳蝸外毛細胞 → 對稱受損引起震動幻視 (oscillopsia)、不對稱引起眩暈與感音聽損（Loop diuretics、Vancomycin 會加重）。\n- @@NSAIDs / Aspirin@@：多為可逆性耳蝸功能改變。" },
        { "head": "Systemic blood flow（影響血流）", "body": "各類降血壓藥（利尿劑、β-blocker、血管擴張劑、CCB、α-blocker）造成姿勢性低血壓、頭重腳輕與暈厥。" },
        { "head": "CNS drugs（中樞神經藥物）", "body": "抗精神病藥、抗憂鬱劑（TCA、MAOI、SSRI）、鎮靜安眠藥作用於 dopamine、serotonin、GABA、ACh 路徑，造成昏沉、眩暈或共濟失調。" },
        { "head": ">90% 頭暈病因速覽", "body": "BPPV（頂帽／半規管沉石）、Menière's（內淋巴水腫）、VN（前庭神經發炎）、Labyrinthitis（內耳迷路發炎）、VM（血管痙攣）、Perilymphatic fistula（外淋巴滲漏）、VBI（循環不足）、Postural hypotension（灌流不足）。", "low_priority": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "十四、測量工具比較：ENG vs. VNG（北榮使用）",
      "subtitle": "電位間接感應 vs. 紅外線攝影機直接追蹤（114-10、117-10 必考比較！）",
      "source_ref": "共筆 p.28｜Slide 39–40",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_14.jpg", "caption": "圖 14：ENG（眼震電圖）——在眼周貼電極片，間接偵測角膜—視網膜電位差" },
        { "image": "lec_02_fig_15.jpg", "caption": "圖 15：VNG（眼震錄影圖，北榮使用）——戴紅外線眼罩直接錄影瞳孔；下圖蓋上蓋子阻斷固視 (Vision denied)" }
      ],
      "panel_title": "ENG vs. VNG 四大比較（高頻考點）",
      "bullets": [
        { "head": "紀錄方式（定義題必考）", "body": "- @@ENG (Electro-Nystagmography)@@：間接使用電極貼片量測{{past:Corneal-retinal potential}}（角膜正、視網膜負電位差）。\n- @@VNG (Video-Nystagmography)@@：直接以紅外線錄影追蹤瞳孔與視線角度（==117-10 陷阱==：將此電位機制誤植給 VNG）。", "exam": true },
        { "head": "建置成本（價位）", "body": "ENG 相對便宜；@@VNG 昂貴@@。", "exam": true },
        { "head": "垂直眼震紀錄 (Vertical)", "body": "ENG !!易受眨眼與閉眼干擾 (eye blink artifact)!!；VNG 品質佳 (good)。", "exam": true },
        { "head": "旋轉眼震紀錄 (Torsion)", "body": "ENG !!無法紀錄順／逆時針旋轉眼震 (No)!!；VNG !!可以紀錄 (Yes)!!（==114-10 正解考點==）。", "exam": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "十五、VNG 動眼評估 (1)：凝視穩定度與跳視 (Saccades)",
      "subtitle": "頭不動、不刺激前庭——異常代表中樞 (CNS) 或神經路徑病變！",
      "source_ref": "共筆 p.28–29｜Slide 41–47",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_16.jpg", "caption": "圖 16：Gaze-Horizontal 與 Spontaneous Nystagmus 正常紀錄——線條平直無波動（慢相 4°/sec 連續 3 次才算眼震）" },
        { "image": "lec_02_fig_17.jpg", "caption": "圖 17：Saccade 波形——A 為正常方波；B 紅圈處為眼球辨距不良 (Overshoot / Hypermetria，追訊號跑過頭)" }
      ],
      "panel_title": "Oculomotor Evaluation 核心邏輯",
      "prose": "動眼評估在@@無前庭刺激@@（頭部靜止）下執行，目的在找出@@是否有中樞 (腦幹／小腦／皮質) 問題@@，確保後續解讀周邊檢查不出錯。",
      "bullets": [
        { "head": "Gaze Stability（凝視穩定度）", "body": "每個方向注視 10 秒～1 分鐘：\n- @@Spontaneous@@：直視前方＋眼罩阻斷固視 (vision denied)，異常表自發性眼震。\n- @@Gaze-evoked@@：上下左右偏移 @@< 30°@@（!!超過 30° 會產生正常生理性終點眼震!!），出現眼震即異常。", "exam": true },
        { "head": "Saccades（跳視）", "body": "目標點不連續左右跳動，測「迅速把興趣物體帶至最佳視域 (fovea)」的能力（舊老師考點）。觀察三指標：\n- @@Velocity@@：眼球移動最大速度\n- @@Accuracy (%)@@：眼球移動距離／目標距離。小於 100% 為 @@Undershoot (hypometria，不足)@@；大於 100% 為 @@Overshoot (hypermetria，過頭)@@\n- @@Latency@@：目標動到眼睛動的時間差（高齡可能延長）", "exam": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "十六、VNG 動眼評估 (2)：追視 (Smooth Pursuit) 與頭位測試",
      "subtitle": "平滑追視異常指向中樞 × Positioning vs. Positional 一字之差",
      "source_ref": "共筆 p.29–30｜Slide 48–52",
      "fig_pos": "right",
      "figures": [
        { "image": "lec_02_fig_18.jpg", "caption": "圖 18：Smooth Pursuit 波形——A 正常正弦波；B Saccadic pursuit（階梯狀，帕金森氏症）；C Ataxic pursuit（忽大忽小，小腦病變）" }
      ],
      "panel_title": "Smooth Pursuit 與頭位檢查",
      "bullets": [
        { "head": "Smooth Pursuit（追視）", "body": "綠球緩慢連續左右移動，測三指標：\n- @@Velocity gain@@＝peak eye V / peak target V（完美＝1）\n- @@Asymmetry (%)@@＝(Gain 去 − Gain 回) × 100%\n- @@Phase angle@@：落後 (lagging) 或超前 (leading) 目標\n高頻或高齡微跟不上可正常；@@Saccadic (階梯狀)@@ 關聯帕金森氏症，@@Ataxic (亂波)@@ 關聯小腦病變。" },
        { "head": "Positioning Testing（頭位「變換」眼震）", "body": "在@@頭位從 A 移到 B 的瞬間@@誘發眼震，維持新姿勢後眼震@@慢慢消失（會疲乏）@@。代表檢查：{{past:Dix-Hallpike maneuver}}（診斷 BPPV）。", "exam": true },
        { "head": "Positional Testing（頭位／靜態眼震）", "body": "頭轉至最終位置後，@@維持靜態仍持續出現眼震（不消失）@@。出現即視為異常（如單一姿勢 SPV > 6°/s、≥3 姿勢有 SPV、有症狀或單一姿勢方向改變）。", "exam": false }
      ],
      "callout": {
        "kind": "tip",
        "title": "一字之差秒分辨",
        "body": "@@Position-ING（進行式，動的時候暈）@@＝頭位變換瞬間出現、會消失（BPPV）；@@Position-AL（靜態位置）@@＝停下來還一直晃、不會消失（異常 sign）。"
      }
    },
    {
      "layout": "figure_study",
      "title": "十七、溫差試驗 (Caloric Test) 原理、步驟與 COWS 口訣",
      "subtitle": "VNG 最有價值之測試——低頻 (0.004 Hz) 獨立測試單側水平半規管",
      "source_ref": "共筆 p.31｜Slide 53–56",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_19.jpg", "caption": "圖 19：標準擺位——病人仰躺、頭前傾抬高 30°，使原本上傾 30° 的水平半規管轉為「垂直地面、Ampulla 在上」" },
        { "image": "lec_02_fig_20.jpg", "caption": "圖 20：對流機轉——冷水 (30°C) 使內淋巴下沉遠離壺腹 (Utriculofugal，抑制－)；溫水 (44°C) 使內淋巴上升朝向壺腹 (Utriculopetal，刺激＋)" }
      ],
      "panel_title": "步驟、參數與牛牛口訣",
      "bullets": [
        { "head": "標準擺位（114-11、117-10 考點！）", "body": "受測者仰躺，{{past:仰躺頭抬高 30°}}（因站立時水平半規管夾水平 30°），此時{{prof:水平半規管}}垂直地面、壺腹朝上，對流效應最強（{{past:刺激水平半規管}}）。", "exam": true },
        { "head": "灌注介質與參數（北榮用空氣）", "body": "- @@水@@：冷水 30°C／溫水 44°C，250 mL，30 秒\n- @@空氣@@（北榮常用，較舒適）：冷空氣 24°C／溫空氣 50°C，8 L/min，60 秒\n!!絕非超過 60°C!!（114-11 陷阱）。", "exam": true },
        { "head": "熱刺激機制（套用 Ewald's 2nd Law）", "body": "溫空氣加熱水平半規管 → 內淋巴膨脹上浮、@@流向壺腹 (ampullopetal / utriculopetal)@@ → 刺激同側前庭核 (＋) → 同側內直肌＋對側外直肌收縮 → @@對側慢相@@ → !!同側快相（眼震朝灌注耳）!!。", "exam": true },
        { "head": "{{prof:COWS}} 牛牛口訣（必背！）", "body": "- @@C@@old（冷）→ @@O@@pposite（對向）：{{past:右耳冷風}} → {{past:左向眼震}}（117-10 考過！）。\n- @@W@@arm（熱）→ @@S@@ame（同向）：右耳溫風 → 右向眼震；左耳溫風 → 左向眼震。", "exam": true }
      ]
    },
    {
      "layout": "figure_study",
      "title": "十八、Caloric Test 判讀：SCV、Jongkee's 公式與 TES",
      "subtitle": "慢相看斜率速度、快相看方向 × VNG 的臨床價值與三大限制",
      "source_ref": "共筆 p.31–33｜Slide 57–63",
      "fig_pos": "right",
      "fig_grid": true,
      "figures": [
        { "image": "lec_02_fig_21.jpg", "caption": "圖 21：慢相速度 (SCV / SPV) 計算——縱軸為眼球角度 (+右/-左)、橫軸為時間，較緩斜線斜率 δy/δx = deg/sec" },
        { "image": "lec_02_fig_22.jpg", "caption": "圖 22：Caloric Summary 報告判讀——左/右耳冷熱平均 SCV、固視抑制指數 FI (Fix/Non-fix)、RVR (UW) 與 TES" }
      ],
      "panel_title": "兩大公式與判讀紅線",
      "bullets": [
        { "head": "Unilateral Weakness (UW / RVR / CP)", "body": "Jongkee's formula：@@[(RW + RC) − (LW + LC)] ÷ (RW + RC + LW + LC) × 100%@@。\n- 若 @@UW ≥ 20–30%@@（常用 >25%）→ 弱側有周邊前庭損傷。\n- !!極重要陷阱（114-11、117-10 皆考！）!!：UW 40% !!無法單獨斷定是哪一個位置受損!!（可能是 HSCC、上前庭神經或 VIII 根部入口區），更!!不是下前庭神經!!。", "exam": true },
        { "head": "Total Eye Speed (TES)", "body": "TES = RW + RC + LW + LC。若 @@< 22–30 deg/sec@@（或 TotRE < 12 且 TotLE < 12），懷疑雙側前庭功能低下，需另加檢查確認（不可單憑低 TES 確診）。" },
        { "head": "VNG 的四大用途", "body": "1. 辨識病灶側別／位置\n2. 量化損傷嚴重度\n3. 追蹤中樞代償恢復（例如 3 個月後複測）\n4. 破壞性手術 (ablative procedure) 前評估對側耳功能" },
        { "head": "VNG 做不到的三件事（必記）", "body": "1. !!無法給特定周邊疾病診斷!!（需靠病史與理學檢查）\n2. !!無法排除周邊前庭疾病!!（Caloric 只測水平半規管，對垂直管、耳石、下前庭神經資訊有限）\n3. 無法預測病人實際功能失能程度（因人有代償差異）", "exam": true }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "十九、VNG 中樞異常徵象 (Central Signs) 速查表",
      "subtitle": "老人可能微幅出現；年輕人或明顯異常需積極排查腦幹、小腦與神經退化疾病",
      "source_ref": "共筆 p.33–34｜Slide 64–65",
      "headers": ["Central Sign（中樞徵象）", "判讀定義與表現", "可能損傷部位／關聯疾病"],
      "rows": [
        [
          "Caloric inversion",
          "眼震方向!!違反 COWS 口訣!!（先確認沒有左右灌錯或耳溫誤設）",
          "中樞腦幹病灶"
        ],
        [
          "Failure of fixation suppression",
          "固視抑制指數 @@FI = Fix / Non-fix@@；{{prof:FI > 0.6}}（張眼注視光點仍壓不住眼震）",
          "腦幹／小腦前庭抑制路徑"
        ],
        [
          "Caloric perversion",
          "水平溫差刺激卻誘發出!!垂直眼震!!",
          "@@腦幹 (Brainstem)@@ 病灶"
        ],
        [
          "Bilateral hyperreflexia",
          "冷熱刺激反應異常超強（圖表紅藍柱頂到上下界）",
          "小腦抑制前庭反射路徑受損（例：多發性硬化症 MS）"
        ],
        [
          "Bilateral vestibular hypofunction",
          "冷熱灌風四象限幾乎無反應（老人退化常見；年輕人須警覺）",
          "顱內壓上升、神經退化疾病（或雙側耳毒性藥物）"
        ],
        [
          "Multidirectional nystagmus",
          "各個凝視方向都出現眼震（方向會改變）",
          "中樞神經病變"
        ],
        [
          "Pursuit abnormalities",
          "@@Saccadic@@（階梯狀）／@@Ataxic@@（亂波）／@@Asymmetric@@（不對稱）",
          "Saccadic → 帕金森氏症\nAtaxic → 小腦\nAsymmetric → 腦幹"
        ],
        [
          "Saccadic abnormalities",
          "@@Overshoot dysmetria@@（過頭）／@@Undershoot dysmetria@@（不足）",
          "Overshoot → 小腦、腦幹\nUndershoot → 小腦、神經退化疾病"
        ]
      ]
    },
    {
      "layout": "clinical_takeaways",
      "title": "二十、Take Home Messages 與考前速記",
      "subtitle": "丁冠中醫師親自條列之四大核心總結（Slide 66）＋ 秒殺記憶卡",
      "source_ref": "共筆 p.2、12–13、35–37｜Slide 66",
      "take_homes": [
        { "head": "1. 前庭解剖與離子／空間夾角", "body": "半規管＝角加速度（Cupula，無耳石）；Utricle＝水平直線、Saccule＝垂直直線（耳石碳酸鈣）。水平半規管@@夾水平面 30°@@；Endolymph 高 K⁺ 低 Na⁺。" },
        { "head": "2. Ewald's law、VOR 與眼震", "body": "水平管 @@ampullopetal 興奮@@（垂直管相反）；VOR 頭左轉雙眼等角右移穩固影像。@@慢相＝病灶拖曳，快相＝大腦拉回（定義眼震方向）@@。" },
        { "head": "3. 頭暈問診與中樞 vs 周邊", "body": "診斷 @@70% 靠病史@@。黃色 2×2（聽損 × 陣發/持續）秒分 Menière's / Labyrinthitis / BPPV / VN。遇!!無法走路、純垂直／方向改變眼震、不被注視抑制、AICA 聽損或第六感怪異!!，優先排除中樞病灶。" },
        { "head": "4. VNG vs ENG 與 Caloric Test", "body": "ENG 貼片測電位（怕眨眼、不能錄 torsion）；VNG 紅外線錄影（貴、可錄垂直與 torsion）。Caloric test 仰躺抬頭 @@30°@@ 測水平半規管；{{prof:COWS}}（冷對熱同）；UW 異常!!無法區分 HSCC / 上前庭神經 / VIII 根部!!，正常也無法排除其他前庭結構病灶。" }
      ],
      "mnemonic_title": "考前秒殺口訣",
      "mnemonics": "COWS（牛牛口訣）：Cold Opposite（冷對向）、Warm Same（熱同向）｜黃色 2×2：沒聽損＝BPPV(短) / VN(長)；有聽損＝Menière's(反覆低頻) / Labyrinthitis(持續)｜Caloric 限制：只測「水平管、上前庭」，正常不等於全正常、UW 40% 不能喊下前庭神經｜FI > 0.6＝固視抑制失敗（中樞）｜VNG 三檢查：動眼（中樞）、Position-ing/al（動/靜）、Caloric（水平管）。"
    }
  ],
  "quizzes": [
    {
      "year": "117-10",
      "stem": "承上題，陳先生後續被轉介至耳科門診，經過一項特殊治療後，躺下來眩暈的狀況立刻改善，但陳先生要求做更進一步的檢查，醫師於是安排 Videonystagmography (VNG) 檢查，關於此項檢查，以下何者為是？",
      "options": [
        { "label": "A", "text": "VNG 藉由 Corneal-retinal potential 來紀錄眼球運動狀況", "correct": false, "explain": "錯誤。藉由角膜—視網膜電位差（corneal-retinal potential）間接量測的是 ENG（眼震電圖）；VNG 是以紅外線錄影系統直接追蹤瞳孔與視線角度。" },
        { "label": "B", "text": "Caloric test 測試時請病人仰躺約 30°，灌注熱風(水)及冷風(水)，刺激水平半規管得到結果。", "correct": true, "explain": "正確。站立時水平半規管前高後低夾水平面 30°，仰躺抬頭 30° 可使水平半規管垂直於地面（ampulla 在上），讓冷熱空氣／水產生的內淋巴對流效應最強。" },
        { "label": "C", "text": "Caloric test 右耳給予冷風刺激，會誘發前庭功能正常人的眼振方向朝向右側", "correct": false, "explain": "錯誤。依 COWS（Cold Opposite）原則，右耳冷風刺激會產生左向眼震（快相朝向左側，慢相朝向右側）。" },
        { "label": "D", "text": "算 unilateral weakness (UW) 得到右側相較左側弱 40%，可以判定是右側前庭神經支配的系統出了問題", "correct": false, "explain": "錯誤。Caloric test 的 UW 異常只能顯示「右側水平半規管相關周邊前庭系統」較弱，病灶可能位於 HSCC、上前庭神經或第八對腦神經根部入口區，無法單憑此數據直接鎖定是哪一個神經結構（且不代表下前庭神經）。" }
      ],
      "takeaway": "丁冠中醫師核心重複考點（幾乎克隆 114-10、114-11）：VNG≠電位差、Caloric 仰躺抬頭 30°、COWS 冷對熱同、UW 不能精準定位神經分支。"
    },
    {
      "year": "117-09",
      "stem": "陳先生研究所剛畢業，成功入職心中所屬的公司，為了拚業績每天工作加班，早出晚歸，常常熬夜完成主管交辦的事項。某天加班完剛躺下來發現在頭暈，眼前的一切都在旋轉，噁心感、嚇得立刻爬起來衝去急診。醫師發現陳先生意識清楚，神經學檢查沒有明顯的異常，活動自如，暈在他起來之後就消失了，請問以下四個「有可能」何者最有可能？",
      "options": [
        { "label": "A", "text": "有可能是良性陣發性眩暈症 (BPPV)，可做耳石復位術 (Dix-Hallpike maneuver and Epley maneuver)。", "correct": true, "explain": "正確。剛躺下即天旋地轉、起身後迅速消失且神經學檢查無異常，完全符合 BPPV 的姿勢誘發短暫眩暈；臨床以 Dix-Hallpike 診斷並以 Epley 復位術治療。" },
        { "label": "B", "text": "有可能是迷路炎 (Labyrinthitis)，但需要純音聽力檢查來驗證。", "correct": false, "explain": "錯誤。迷路炎為持續性眩暈（數小時至數天）且伴隨聽力損失與耳鳴，不會一起身就消失。" },
        { "label": "C", "text": "有可能是前庭神經炎 (Vestibular neuritis)，可使用口服類固醇症狀治療。", "correct": false, "explain": "錯誤。前庭神經炎為持續劇烈眩暈（數天），坐臥皆暈，不會因坐起而立即緩解。" },
        { "label": "D", "text": "這是少見的 Perilymph fistula", "correct": false, "explain": "錯誤。外淋巴瘻管常有外傷、耳科手術或壓力／噪音誘發史並伴隨感音聽損，與本案典型姿勢性短暫眩暈不符。" }
      ],
      "takeaway": "「躺下暈、起來好、無聽損、無神經學異常」＝秒選 BPPV。"
    },
    {
      "year": "117-08",
      "stem": "承上題，耳科醫師給予王先生治療後，頭暈與耳鳴的狀況慢慢改善，生活恢復一切正常，工作效率提升，請問醫師的治療最不可能為何？",
      "options": [
        { "label": "A", "text": "耳石復位術 (Dix-Hallpike maneuver and Epley maneuver)", "correct": true, "explain": "正確（最不可能）。王先生診斷為梅尼爾氏症（Menière's disease），耳石復位術是治療 BPPV 的處置，對內淋巴水腫無效。" },
        { "label": "B", "text": "生活作息衛教與前庭復健指導", "correct": false, "explain": "梅尼爾氏症與壓力、作息相關，低鹽飲食與規律作息衛教、前庭復健皆為合理治療。" },
        { "label": "C", "text": "口服類固醇 (Prednisolone)", "correct": false, "explain": "合併低頻感音性聽損時，口服類固醇常用於急性期搶救聽力與減緩發炎。" },
        { "label": "D", "text": "口服利尿劑 (Diuretic)", "correct": false, "explain": "利尿劑可減少內淋巴液水分累積，常用於梅尼爾氏症控制。" }
      ],
      "takeaway": "把 BPPV 的 Epley maneuver 套到 Menière's disease 上就是送分陷阱。"
    },
    {
      "year": "117-07",
      "stem": "王先生 45 歲以來工作都是從事容器、游刃有餘，但近兩年工作壓力大增，時常眩暈發作，暈起來天旋地轉，導致常常匆匆忙忙，連滾帶爬去就醫。王先生說眩暈發作時常常伴隨耳悶與耳鳴，導致工作效率下降很多，醫師安排聽力檢查，發現王先生有低頻聽損的問題，請問王先生最可能是什麼問題？",
      "options": [
        { "label": "A", "text": "Vestibular neuritis", "correct": false, "explain": "前庭神經炎不會伴隨聽力損失、耳悶或耳鳴，且多為單次持續發作。" },
        { "label": "B", "text": "Benign paroxysmal positional vertigo", "correct": false, "explain": "BPPV 為短暫姿勢誘發眩暈，不會有耳悶、耳鳴或低頻聽損。" },
        { "label": "C", "text": "Menière's disease", "correct": true, "explain": "正確。反覆發作眩暈＋耳悶耳鳴＋低頻聽損，是梅尼爾氏症最經典的臨床三聯徵。" },
        { "label": "D", "text": "Labyrinthitis", "correct": false, "explain": "迷路炎雖有聽損，但通常為單次持續發作而非反覆陣發性發作與低頻波動聽損。" }
      ],
      "takeaway": "黃色 2×2 表：有聽損 (低頻) ＋ 反覆陣發 ＝ Menière's disease。"
    },
    {
      "year": "117-06",
      "stem": "下列關於內耳的描述，哪一項正確？",
      "options": [
        { "label": "A", "text": "三半規管 (Semicircular Canal) 負責頭部的角加速度偵測", "correct": true, "explain": "正確。三條彼此垂直的半規管藉由壺腹內 Cupula 隨內淋巴液流動擺動，偵測頭部旋轉的角加速度。" },
        { "label": "B", "text": "球囊 (Saccule) 負責頭部的水平直線加速度", "correct": false, "explain": "錯誤。球囊 (Saccule) 負責「垂直」直線加速度；水平直線加速度由橢圓囊 (Utricle) 負責。" },
        { "label": "C", "text": "水平半規管 (Lateral semicircular canal) 與水平面平行", "correct": false, "explain": "錯誤。水平半規管與水平面夾 30° 角（前高後低），並非平行。" },
        { "label": "D", "text": "耳石 (Otolith) 所在位置是三半規管的 Cupula", "correct": false, "explain": "錯誤。耳石位於 Utricle 與 Saccule 的耳石膜 (macula) 上；正常半規管 Cupula 不含耳石。" }
      ],
      "takeaway": "前庭解剖三連陷阱：水平管夾 30°、Utricle 水平／Saccule 垂直、耳石在囊斑不在 Cupula。"
    },
    {
      "year": "115-5（舊老師）",
      "stem": "關於眼振 (Nystagmus) 以及眼振電圖 (Nystagmography, ENG/VNG) 的敘述，何者錯誤？",
      "options": [
        { "label": "A", "text": "眼振方向定義為快相方向 (fast phase)。慢相 (slow phase) 才是真正因為疾病導致的不正常活動，比如前庭神經發炎，不斷刺激導致中樞以為頭在旋轉", "correct": false, "explain": "敘述正確。慢相由病理或生理性前庭失衡驅動，快相則為中樞代償拉回，臨床定義快相為眼震方向。" },
        { "label": "B", "text": "其中 Caloric test 測試時，若在右側外耳道灌注溫水 (44°C) 或溫空氣 (50°C) 則會產生向右側之眼振", "correct": false, "explain": "敘述正確。依 COWS（Warm Same），右耳溫刺激會產生同向（向右）的快相眼震。" },
        { "label": "C", "text": "周邊型眼振通常是垂直型的，也因為 VOR 通常正常所以可能向右看眼振向右，向左看眼振向左", "correct": true, "explain": "正確（本選項為錯誤敘述）。周邊型眼震通常為「水平或水平旋轉型」且方向固定（符合 Alexander's law）；垂直型或隨凝視方向改變 (direction-changing) 的眼震皆屬中樞型。" },
        { "label": "D", "text": "周邊型眼振可能是由前庭神經病灶所導致的，但其可以被注視 (gaze fixation) 這個動作所抑制，而中樞型眼振就不受注視抑制所影響", "correct": false, "explain": "敘述正確。視覺固視可抑制周邊性眼震，但無法抑制中樞性眼震。" }
      ],
      "takeaway": "純垂直型、方向改變型、不被注視抑制——三者都是中樞型眼震。"
    },
    {
      "year": "115-4（舊老師）",
      "stem": "一位 50 多歲女性因頭暈來到診間，主述為頭暈，每次從坐姿躺下去要睡覺的時候就會一陣天旋地轉的暈眩，看東西旋轉的時間持續數秒鐘，但當身體靜止一段時間後就緩解了，換個姿勢又再發生一次。關於這位患者的疾病，下列敘述何者正確？（複選）",
      "options": [
        { "label": "A", "text": "最可能的病因為病毒感染，或是內淋巴瘻管 (Perilymph Fistula)", "correct": false, "explain": "錯誤。最可能診斷為 BPPV（耳石脫落）；病毒感染多指前庭神經炎／迷路炎。" },
        { "label": "B", "text": "若為 Benign Paroxysmal Positional Vertigo 良性陣發性位置性眩暈，超過九成的患者為後半規管耳石脫落所造成，依序可能為水平半規管耳石脫落，而上半規管的耳石脫落較少見", "correct": true, "explain": "正確。BPPV 約 90% 侵犯後半規管、6–8% 水平半規管、<1% 上半規管。" },
        { "label": "C", "text": "題幹敘述最有可能的診斷為 Benign Paroxysmal Positional Vertigo 良性陣發性位置性眩暈，一般需要接受中耳手術處裡", "correct": false, "explain": "錯誤。BPPV 不需手術，以耳石復位術為首選，多數亦可自行改善。" },
        { "label": "D", "text": "若無頸椎疾患，治療的首選為耳石復位術 (Canalith repositioning maneuver)，Epley maneuver 就是其中一種", "correct": true, "explain": "正確。後半規管 BPPV 首選 Epley maneuver；水平半規管則用 BBQ maneuver。" }
      ],
      "takeaway": "BPPV：後半規管 90% → 首選 Epley maneuver 復位術，無需手術。"
    },
    {
      "year": "115-3（舊老師）",
      "stem": "一位 40 多歲女性因頭暈來到診間，主述為頭暈，暈起來的時候會天旋地轉，看東西旋轉的時間持續大約數小時，同時合併耳朵悶脹感，好像聽聲音被堵塞的感覺，因為同時合併噁心嘔吐的感覺，所以一吃東西就會想要吐。關於這位患者的疾病，下列敘述何者錯誤？（複選）",
      "options": [
        { "label": "A", "text": "若這種症狀以前就有發生過，有時候甚至有合併有耳鳴以及低頻的聽力損失，那這位患者很可能為梅尼爾氏症 (Ménière's disease).", "correct": false, "explain": "敘述正確。反覆發作、耳悶耳鳴與低頻聽損高度指向梅尼爾氏症。" },
        { "label": "B", "text": "若是第一次發生，最近合併有感冒症狀，則也有可能為前庭神經炎 (Vestibular Neuritis)，患者常經過休息後會改善", "correct": true, "explain": "正確（錯誤敘述）。病人有明確「耳朵悶脹感、聽聲音被堵塞」，前庭神經炎不會有聽力症狀；若第一次發生＋感冒＋耳悶聽損應優先想到迷路炎 (Labyrinthitis)。" },
        { "label": "C", "text": "如果該患者同時合併有頭痛及怕光怕吵的情形，前庭型偏頭痛 (vestibular migraine) 也可能為其病因", "correct": false, "explain": "敘述正確。前庭型偏頭痛可出現耳悶與頭痛、畏光怕吵等偏頭痛特徵。" },
        { "label": "D", "text": "若該疾符合：1.至少一次自發性眩暈，每次持續 20 分鐘至 12 小時。2.曾經在暈眩發作時合併感音性聽損。3.耳悶或耳鳴症狀是浮動的。4.沒有其他前庭疾病診斷。則可以確診為梅尼爾氏症 (definite Ménière's disease)", "correct": true, "explain": "正確（錯誤敘述）。確診梅尼爾氏症條件為「至少兩次（≥2）」自發性眩暈發作（每次 20 分～12 小時），且須記錄到「低至中頻」感音性聽損；只發生一次不能確診（註：共筆詳解漏寫 D，但簡答為 BD，醫學上確為 BD）。" }
      ],
      "takeaway": "VN 無聽損；確診梅尼爾氏症須「≥2 次發作」＋低至中頻感音聽損。"
    },
    {
      "year": "115-2（舊老師）",
      "stem": "前庭眼動反射 (Vestibulo-ocular reflex, VOR) 對於暈眩病人息息相關，下列關於 VOR 敘述何者錯誤？",
      "options": [
        { "label": "A", "text": "VOR 的功能主要是固定視線範圍，例如可以讓人邊跑邊追蹤物體", "correct": false, "explain": "敘述正確。VOR 在轉頭或移動時使眼球向反向等角轉動，穩定視網膜影像。" },
        { "label": "B", "text": "當人向右轉頭的時候，內淋巴液會流動，刺激壺腹 (crista ampullaris)，經由第三對以及第六對腦神經 (CN3 及 CN6) 的協調導致眼睛向左轉動，這就是 VOR 作用的結果", "correct": false, "explain": "敘述正確。頭右轉 → 右前庭核(+) → 右 CN3（內直肌）與左 CN6（外直肌）興奮 → 雙眼向左轉。" },
        { "label": "C", "text": "正常內耳功能的人，VOR 不會出現，若有病理性問題出現，如前庭神經炎、VOR 就會被活化導致很厲害的眼振", "correct": true, "explain": "正確（錯誤敘述）。正常人 VOR 隨時都在運作（幫你邊走邊看清楚）；病理性不對稱放電則使正常 VOR 誤以為頭在轉而引發自發眼震。" },
        { "label": "D", "text": "冷熱溫度刺激內耳的時候，透過 VOR 的反應會看到眼振的出現，可以當作眩暈病人前庭功能檢查的項目", "correct": false, "explain": "敘述正確。即 Caloric test 原理。" }
      ],
      "takeaway": "VOR 是正常人必備的視覺防手震系統，絕非病變才出現。"
    },
    {
      "year": "115-1（舊老師）",
      "stem": "有關內耳 (inner ear) 的敘述，下列何者錯誤？",
      "options": [
        { "label": "A", "text": "內耳包含耳蝸 (Cochlea) 以及前庭系統 (Vestibular system)，分別掌管聽力以及內耳平衡功能", "correct": false, "explain": "敘述正確。" },
        { "label": "B", "text": "前庭系統由耳石器官 (Otolithic organs)（包含橢圓囊 Utricle 以及球囊 Saccule）以及三個半規管 (Semicircular Canals) 所組成（上半規管、水平半規管以及後半規管）", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "橢圓囊、球囊負責角加速度 (angular acceleration) 而水平半規管負責線性加速度 (linear acceleration)，可以幫助頭位置的辨識", "correct": true, "explain": "正確（錯誤敘述）。兩者寫反了！橢圓囊與球囊負責「線性加速度」，三半規管負責「角加速度」。" },
        { "label": "D", "text": "內耳內有內淋巴液以及外淋巴液，流動可以傳遞聲波以及幫助頭位置識別，其中內淋巴液類似細胞內液，鈉離子濃度低鉀離子濃度高", "correct": false, "explain": "敘述正確。內淋巴液＝高 K⁺ 低 Na⁺（似細胞內液）。" }
      ],
      "takeaway": "耳石器官管直線、半規管管角加速度；內淋巴液高 K⁺ 低 Na⁺。"
    },
    {
      "year": "114-11（Part 2）",
      "stem": "針對 caloric test 的檢查與結果判讀，以下何者為是？",
      "options": [
        { "label": "A", "text": "左耳給予熱風刺激，會誘發前庭功能正常人的眼震方向朝向右側", "correct": false, "explain": "錯誤。依 COWS（Warm Same），左耳熱風刺激應誘發朝向「左側」的快相眼震。" },
        { "label": "B", "text": "算 unilateral weakness (UW) 得到右側相較左側弱 40%，可以判定是右側下前庭神經支配的系統出了問題", "correct": false, "explain": "錯誤。Caloric test 主要測水平半規管（屬上前庭神經分支），且無法單獨區分 HSCC、上前庭神經或 VIII 根部入口區，絕非下前庭神經。" },
        { "label": "C", "text": "不管是灌熱水或熱風，溫度都要高於 60 度 C 才會誘發出結果", "correct": false, "explain": "錯誤。溫水標準為 44°C、溫空氣為 50°C，遠低於 60°C（過高會燙傷耳道鼓膜）。" },
        { "label": "D", "text": "測試時請病人仰躺頭抬高 30 度，灌熱風(水)及冷風(水)，刺激水平半規管得到結果", "correct": true, "explain": "正確。仰躺頭抬高 30° 使水平半規管垂直於地面，對流刺激效果最佳。" }
      ],
      "takeaway": "丁冠中經典考題：仰躺抬頭 30°、44°C 水／50°C 風、UW 異常 ≠ 下前庭神經。"
    },
    {
      "year": "114-10（Part 2）",
      "stem": "針對 Electronystagmography (ENG) 和 Videonystagmography (VNG) 的比較，以下何者為非？",
      "options": [
        { "label": "A", "text": "建置成本以 VNG 高於 ENG", "correct": false, "explain": "敘述正確。VNG 紅外線眼罩錄影設備較昂貴。" },
        { "label": "B", "text": "ENG 相較於 VNG，容易受閉眼而干擾判讀", "correct": false, "explain": "敘述正確。ENG 量測眼周電位，極易受眨眼／閉眼肌電干擾 (eye blink artifact)。" },
        { "label": "C", "text": "ENG 相較於 VNG，可有較好的順時針或逆時針眼震紀錄", "correct": true, "explain": "正確（錯誤敘述）。ENG 無法紀錄旋轉性（torsional，順／逆時針）眼震；VNG 直接錄影虹膜／瞳孔才可以紀錄。" },
        { "label": "D", "text": "ENG 使用電位改變間接紀錄眼球運動狀況", "correct": false, "explain": "敘述正確。利用角膜—視網膜電位差。" }
      ],
      "takeaway": "VNG 贏在「可錄垂直（不受眨眼干擾）」與「可錄旋轉 (torsion)」，輸在「貴」。"
    },
    {
      "year": "114-10（Part 1）",
      "stem": "小陳的同事 30 歲，某一天也突然頭暈，天旋地轉，噁心嘔吐，不論坐著躺著都在暈，而且發現左耳耳鳴很大聲，聽不清楚，小陳還發現他同事的眼球一直水平晃動。關於小陳同事的病情，以下何者為是？",
      "options": [
        { "label": "A", "text": "是良性陣發性眩暈症 (BPPV)，須趕緊做耳石復位術 (Dix-Hallpike maneuver and Epley maneuver)", "correct": false, "explain": "錯誤。坐著躺著都持續暈且伴隨聽力下降與耳鳴，絕非 BPPV。" },
        { "label": "B", "text": "有可能是迷路炎 (Labyrinthitis)，可使用口服類固醇與症狀治療", "correct": true, "explain": "正確。急性持續眩暈＋水平眼震＋單耳耳鳴聽損，符合迷路炎表現；臨床可使用口服類固醇與止暈症狀治療。" },
        { "label": "C", "text": "有可能是梅尼爾氏症 (Menière's disease)，需緊急接受內淋巴囊減壓手術 (Endolymphatic sac surgery)", "correct": false, "explain": "錯誤。梅尼爾氏症為反覆陣發性發作，且急性期並不需要緊急內淋巴囊手術。" },
        { "label": "D", "text": "小陳同事還年輕，不需擔心中樞性眩暈", "correct": false, "explain": "錯誤。年輕人仍可能發生血管性（如椎動脈剝離、AICA 阻塞）或去髓鞘等中樞性眩暈，不可掉以輕心。" }
      ],
      "takeaway": "黃色 2×2 表：持續眩暈＋聽損＝迷路炎 (Labyrinthitis)；且絕不可因年輕而排除中樞病灶。"
    },
    {
      "year": "114-09",
      "stem": "承上題（小陳 50 歲躺下睡覺天旋地轉數秒），耳科醫師給予小陳治療後，頭暈立刻改善，終於可以平躺睡覺，生活恢復一切正常，請問醫師的治療最可能為何？",
      "options": [
        { "label": "A", "text": "耳石復位術 (Dix-Hallpike maneuver and Epley maneuver)", "correct": true, "explain": "正確。BPPV 以 Dix-Hallpike 誘發確認後半規管耳石後，施以 Epley maneuver 即可迅速改善（117-08 沿用完全相同選項文句）。" },
        { "label": "B", "text": "靜脈輸液補充 (Intravenous fluid hydration)", "correct": false, "explain": "錯誤。無法立刻解決半規管內游離耳石問題。" },
        { "label": "C", "text": "口服類固醇 (Prednisolone)", "correct": false, "explain": "錯誤。類固醇用於前庭神經炎或急性聽損，非 BPPV 首選。" },
        { "label": "D", "text": "口服利尿劑 (Diuretic)", "correct": false, "explain": "錯誤。利尿劑用於梅尼爾氏症。" }
      ],
      "takeaway": "BPPV 標準處置：Dix-Hallpike 診斷、Epley 治療。"
    },
    {
      "year": "114-08",
      "stem": "小陳 50 歲因為心房顫動 (Atrial fibrillation) 問題規則於心臟科追蹤服藥，近日兩週為眩暈所苦惱，尤其都是在躺下睡覺那一刻，天旋地轉好幾秒，嚇得他不敢躺下睡覺，只能坐著睡，但平時工作和走路又還好，回診時醫師檢查無異常變化，於是轉至耳科門診就診。請問小陳的診斷最可能為何？",
      "options": [
        { "label": "A", "text": "Vestibular neuritis", "correct": false, "explain": "前庭神經炎會持續數天劇烈暈眩，無法正常工作走路。" },
        { "label": "B", "text": "Benign paroxysmal positional vertigo", "correct": true, "explain": "正確。題幹刻意放進 AF 干擾（怕誤選中風），但「躺下瞬間天旋地轉好幾秒、平時走路正常、理學無異常」是最經典的 BPPV 表現。" },
        { "label": "C", "text": "Ménière's disease", "correct": false, "explain": "梅尼爾氏症發作持續 20 分至數小時並伴耳悶耳鳴與低頻聽損。" },
        { "label": "D", "text": "Stroke", "correct": false, "explain": "AF 雖為中風危險因子，但本案眩暈僅數秒且嚴格姿勢誘發、檢查正常，不符合急性腦幹／小腦中風表現。" }
      ],
      "takeaway": "別被共病（AF）騙了！抓緊「時間（數秒）＋誘發（躺下）＋神經學正常」即可鎖定 BPPV。"
    },
    {
      "year": "114-21（舊老師・同 112-5）",
      "stem": "有關內耳系統的敘述，下列何者錯誤？",
      "options": [
        { "label": "A", "text": "內耳由耳蝸、前庭及三半規管組成，執掌聽覺與平衡感覺", "correct": false, "explain": "敘述正確。" },
        { "label": "B", "text": "前庭內的橢圓囊與球囊控制身體對重力的平衡以及對直線加速的感覺", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "三半規管控制身體旋轉的平衡以及對角加速的感覺", "correct": false, "explain": "敘述正確。" },
        { "label": "D", "text": "內耳之內淋巴液組成與細胞間(外)液較相近", "correct": true, "explain": "正確（錯誤敘述）。內淋巴液高 K⁺ 低 Na⁺，組成與「細胞內液」較相近；外淋巴液才與細胞外液相近。" }
      ],
      "takeaway": "內淋巴液似「細胞內液」（高 K⁺ 低 Na⁺）。"
    },
    {
      "year": "114-19（舊老師）",
      "stem": "下列哪一個有關於前庭神經炎 (Vestibular neuritis) 敘述正確？（複選）",
      "options": [
        { "label": "A", "text": "病程以突發性的眩暈、噁心嘔吐但不會伴隨有聽力損失等聽力症狀", "correct": true, "explain": "正確。無聽損是 VN 與迷路炎 (Labyrinthitis) 最主要的區分點。" },
        { "label": "B", "text": "因許多病患常有反覆發病現象，故可能肇因於內耳耳石脫落", "correct": false, "explain": "錯誤。耳石脫落是 BPPV；VN 多在感冒前驅後單次發作，疑與病毒（HSV-1）相關。" },
        { "label": "C", "text": "臨床檢查之影像學檢查常發現內耳迷路水腫現象", "correct": false, "explain": "錯誤。內淋巴水腫為梅尼爾氏症機轉。" },
        { "label": "D", "text": "有研究顯示投予類固醇 (corticosteroid) 對病情會有改善，並縮短病程恢復時間", "correct": true, "explain": "正確。急性期短期類固醇可改善前庭功能恢復。" }
      ],
      "takeaway": "前庭神經炎兩大特徵：無聽損、急性期類固醇有幫助。"
    },
    {
      "year": "114-18 似（舊老師・同 112-2, 113-37）",
      "stem": "下列哪一個有關於良性陣發型姿勢性眩暈 (BPPV) 敘述正確？",
      "options": [
        { "label": "A", "text": "導因於耳石 (otolith) 鬆脫進入半規管內，以水平(外側)半規管最常發生", "correct": false, "explain": "錯誤。以後（後側）半規管最常見（約 90%）。" },
        { "label": "B", "text": "會引起病患有頭昏、眩暈及複視 (diplopia) 症狀", "correct": false, "explain": "錯誤。BPPV 會有眼震但不會引起複視或聽損（複視為中樞警訊）。" },
        { "label": "C", "text": "病程大部分可自行痊癒，少部分會再復發", "correct": true, "explain": "正確。多數會隨耳石吸收或復位痊癒，少數可復發。" },
        { "label": "D", "text": "治療方法以 Hall-pike maneuver 進行復健", "correct": false, "explain": "錯誤。Dix-Hallpike 是「診斷」檢查，治療復健是 Epley maneuver。" }
      ],
      "takeaway": "BPPV：後半規管最常見、無複視無聽損、多可痊癒、Epley 治療。"
    },
    {
      "year": "114-17（舊老師・同 112-1）",
      "stem": "下列哪一個有關於梅尼爾氏症 (Meniere's disease) 敘述正確？",
      "options": [
        { "label": "A", "text": "臨床上有三項特徵 (clinical triad)：急性眩暈、耳鳴及波動性聽損 (fluctuating hearing loss)", "correct": true, "explain": "正確。經典三聯徵即反覆眩暈、耳鳴（及耳悶）與波動性低頻聽損。" },
        { "label": "B", "text": "多好發於 20~30 歲的成人男性", "correct": false, "explain": "錯誤。好發於 40–60 歲，女性較多。" },
        { "label": "C", "text": "導因於外淋巴水腫 (perilymphatic hydrops)，引起內耳失衡", "correct": false, "explain": "錯誤。導因於「內」淋巴水腫 (endolymphatic hydrops)。" },
        { "label": "D", "text": "急性發作時應限制鹽份與水分補充並不可給予抗暈眩藥物", "correct": false, "explain": "錯誤。應低鹽飲食但需補充充足水分並給予抗暈眩藥物。" }
      ],
      "takeaway": "Menière's triad：眩暈＋耳鳴＋波動性聽損；「內」淋巴水腫。"
    },
    {
      "year": "113-40（舊老師）",
      "stem": "有關內耳系統的敘述，下列何者錯誤？",
      "options": [
        { "label": "A", "text": "內耳由耳膜、前庭及三聽小骨組成，執掌聽覺與平衡感覺", "correct": true, "explain": "正確（錯誤敘述）。耳膜（鼓膜）與三聽小骨屬於「中耳」，內耳由耳蝸、前庭與三半規管組成。" },
        { "label": "B", "text": "前庭內的橢圓囊與球囊控制身體對重力的平衡以及對直線加速的感覺", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "三半規管控制身體旋轉的平衡以及對角加速的感覺", "correct": false, "explain": "敘述正確。" },
        { "label": "D", "text": "內耳之內淋巴液組成與細胞內液較相近", "correct": false, "explain": "敘述正確。" }
      ],
      "takeaway": "耳膜＋聽小骨＝中耳；耳蝸＋前庭＋三半規管＝內耳。"
    },
    {
      "year": "113-38（舊老師・同 112-3）",
      "stem": "下列哪一個有關於前庭神經炎 (Vestibular neuritis) 敘述正確？",
      "options": [
        { "label": "A", "text": "病程以突發性的眩暈、噁心嘔吐伴隨有耳鳴或聽力損失等聽力症狀", "correct": false, "explain": "錯誤。VN 無聽力症狀。" },
        { "label": "B", "text": "因許多病患於發病前曾有感冒現象 (Viral prodrome)，故可能肇因於某種病毒", "correct": true, "explain": "正確。多認為與 HSV-1 等病毒伺機活化有關。" },
        { "label": "C", "text": "臨床檢查之影像學檢查常發現同時併有聽神經瘤存在", "correct": false, "explain": "錯誤。無此常規關聯。" },
        { "label": "D", "text": "有研究顯示投予類固醇 (corticosteroid) 對病情不會有改善，反而會惡化", "correct": false, "explain": "錯誤。急性期類固醇可促進恢復。" }
      ],
      "takeaway": "VN：感冒前驅（病毒）、無聽損、類固醇有幫助。"
    },
    {
      "year": "113-36（舊老師）",
      "stem": "下列哪一個有關於梅尼爾氏症 (Meniere's disease) 敘述正確？",
      "options": [
        { "label": "A", "text": "臨床上有三項特徵 (clinical triad)：急性眩暈、耳痛及顏面神經麻痺", "correct": false, "explain": "錯誤。三聯徵為眩暈、耳鳴（耳悶）、波動性聽損。" },
        { "label": "B", "text": "多好發於 20~30 歲的成人男性", "correct": false, "explain": "錯誤。好發於 40–60 歲女性。" },
        { "label": "C", "text": "導因於內淋巴水腫 (endolymphatic hydrops)，引起內耳失衡", "correct": true, "explain": "正確。" },
        { "label": "D", "text": "急性發作時應限制鹽分與水份補充並不可給予抗眩藥物", "correct": false, "explain": "錯誤。需補充水分與抗眩藥物。" }
      ],
      "takeaway": "梅尼爾氏症＝內淋巴水腫 (endolymphatic hydrops)。"
    },
    {
      "year": "113-20（舊老師・同 111-23）",
      "stem": "何者與前庭眼反射無關？（多選）",
      "options": [
        { "label": "A", "text": "Gaze test", "correct": true, "explain": "正確。Gaze test 屬動眼評估，頭部靜止、無前庭刺激，故與 VOR 無關。" },
        { "label": "B", "text": "Saccade test", "correct": true, "explain": "正確。Saccade test 亦屬無前庭刺激的中樞動眼評估，與 VOR 無關。" },
        { "label": "C", "text": "Caloric test", "correct": false, "explain": "利用冷熱對流刺激水平半規管，直接誘發 VOR 眼震。" },
        { "label": "D", "text": "Positional test", "correct": false, "explain": "共筆詳解依舊題歸類為與頭位／前庭重力訊號相關（註：臨床上靜態 positional test 亦常反映中樞前庭張力）。" },
        { "label": "E", "text": "Head thrust test", "correct": false, "explain": "即 Head Impulse Test (HIT)，為直接測試高頻水平 VOR 的床邊檢查。" }
      ],
      "takeaway": "Gaze / Saccade / Pursuit 都是純動眼評估，與 VOR 無關。"
    },
    {
      "year": "113-19（舊老師・同 109-1, 112-14）",
      "stem": "下列何者並非檢查異常眼球運動？",
      "options": [
        { "label": "A", "text": "Saccade test", "correct": false, "explain": "屬動眼評估檢查。" },
        { "label": "B", "text": "Fukuda test", "correct": true, "explain": "正確。Fukuda stepping test（閉眼原地踏步 50 步）評估的是前庭脊髓反射 (VSR) 與步態偏斜，非眼球運動檢查。" },
        { "label": "C", "text": "Caloric test", "correct": false, "explain": "藉由紀錄眼震評估前庭眼反射。" },
        { "label": "D", "text": "Rotation chair test", "correct": false, "explain": "旋轉椅檢查會記錄轉動誘發之眼震。" },
        { "label": "E", "text": "Positional test", "correct": false, "explain": "紀錄靜態頭位下是否有異常眼震。" }
      ],
      "takeaway": "Fukuda stepping test 測腳／VSR，不測眼球。"
    },
    {
      "year": "113-18（舊老師・同 112-13）",
      "stem": "關於溫差試驗 (Caloric test)，下列敘述何者正確？",
      "options": [
        { "label": "A", "text": "在左耳灌入 50 度熱風，左眼眼震慢相向左", "correct": false, "explain": "錯誤。左耳熱風 → COWS (Warm Same) → 快相向左，故「慢相向右」。" },
        { "label": "B", "text": "在右耳灌入 50 度熱風，右眼眼震快相向左", "correct": false, "explain": "錯誤。右耳熱風 → 快相應向右。" },
        { "label": "C", "text": "在左耳灌入 24 度冷風，右眼眼震慢相向右", "correct": false, "explain": "錯誤。左耳冷風 → COWS (Cold Opposite) → 快相向右，故「慢相向左」。" },
        { "label": "D", "text": "在右耳灌入 24 度冷風，左眼眼震快相向左", "correct": true, "explain": "正確。右耳冷風 → 快相向左（雙眼同步向左跳）。" }
      ],
      "takeaway": "看清楚選項問的是「慢相」還是「快相」！雙眼方向一定同步。"
    },
    {
      "year": "113-17（舊老師・同 112-11）",
      "stem": "下列何種方法可用來治療後半規管型良性陣發性姿勢性眩暈 (posterior canal type BPPV)？",
      "options": [
        { "label": "A", "text": "Dix-Hallpike maneuver", "correct": false, "explain": "診斷用，非治療。" },
        { "label": "B", "text": "Barbecue maneuver", "correct": false, "explain": "治療「水平」半規管 BPPV。" },
        { "label": "C", "text": "Gufoni maneuver", "correct": false, "explain": "亦用於水平半規管 BPPV。" },
        { "label": "D", "text": "Epley maneuver", "correct": true, "explain": "正確。Epley maneuver 為後半規管 BPPV 首選耳石復位術。" }
      ],
      "takeaway": "後管 Epley、水平管 BBQ / Gufoni、診斷 Dix-Hallpike。"
    },
    {
      "year": "113-16（舊老師）",
      "stem": "江小姐，27 歲女性，平常工作忙碌，為了釋放壓力去聽搖滾演唱會，歌聲鼓聲轟轟作響時，她卻覺得一陣天旋地轉，眼球亂跳。趕忙回家休息後症狀漸漸好轉同時，江小姐聽覺非常敏感，甚至連自己眼球轉動的聲音都聽得到，也常覺得耳悶耳塞，請問關於江小姐的診斷，最可能為何？",
      "options": [
        { "label": "A", "text": "Benign paroxysmal positional vertigo (BPPV)", "correct": false, "explain": "BPPV 不會因噪音誘發眩暈，也無自聽增強與耳悶。" },
        { "label": "B", "text": "Meniere's disease", "correct": false, "explain": "不會聽到自己眼球轉動聲或受大聲立即誘發眼震眩暈。" },
        { "label": "C", "text": "Superior semicircular canal dehiscence (SSCD)", "correct": true, "explain": "正確。大聲音誘發眩暈（Tullio phenomenon）＋自聽增強（autophony：聽到自己眼球轉動聲）是上半規管裂隙症最典型的第三窗效應表現。" },
        { "label": "D", "text": "Vestibular neuritis", "correct": false, "explain": "無聽覺與噪音誘發特徵。" }
      ],
      "takeaway": "Tullio phenomenon（怕吵頭暈）＋聽到眼球轉動聲＝SSCD。"
    },
    {
      "year": "112-15（舊老師・同 109-3, 106）",
      "stem": "有關 Romberg Test on Foam，下列何者正確？",
      "options": [
        { "label": "A", "text": "扭曲本體感覺", "correct": true, "explain": "正確。站於軟泡綿上會減少／干擾腳底傳入的本體感覺訊號，閉眼再移除視覺，即可提高對前庭系統異常的敏感度。" },
        { "label": "B", "text": "扭曲前庭系統", "correct": false, "explain": "錯誤。" },
        { "label": "C", "text": "扭曲視覺", "correct": false, "explain": "錯誤。移除視覺是靠「閉眼」。" },
        { "label": "D", "text": "扭曲小腦功能", "correct": false, "explain": "錯誤。" },
        { "label": "E", "text": "扭曲大腦皮質功能", "correct": false, "explain": "錯誤。" }
      ],
      "takeaway": "Romberg on foam＝用泡綿干擾本體感覺（閉眼移除視覺）來單獨考驗前庭。"
    },
    {
      "year": "112-12（舊老師）",
      "stem": "下列有關 Meniere's disease 特徵的敘述，何者為非？",
      "options": [
        { "label": "A", "text": "波動性感音性聽損", "correct": false, "explain": "正確特徵（常見低頻波動聽損）。" },
        { "label": "B", "text": "耳鳴、耳塞感", "correct": false, "explain": "正確特徵。" },
        { "label": "C", "text": "致病機轉與外淋巴液水腫有關", "correct": true, "explain": "正確（非）。梅尼爾氏症與「內淋巴液」水腫 (endolymphatic hydrops) 有關。" },
        { "label": "D", "text": "間歇性眩暈", "correct": false, "explain": "正確特徵。" }
      ],
      "takeaway": "又見「內 vs 外淋巴水腫」經典改錯題。"
    },
    {
      "year": "111-24（舊老師）",
      "stem": "Dix-Hallpike maneuver 係檢查是否有",
      "options": [
        { "label": "A", "text": "自發性眼震 (spontaneous nystagmus)", "correct": false, "explain": "直視前方不移動頭部。" },
        { "label": "B", "text": "注視眼震 (gaze nystagmus)", "correct": false, "explain": "請病人向各方位偏移 <30° 注視。" },
        { "label": "C", "text": "視運動性眼震 (optokinetic nystagmus)", "correct": false, "explain": "看連續移動條紋誘發。" },
        { "label": "D", "text": "溫差試驗眼震 (caloric nystagmus)", "correct": false, "explain": "冷熱空氣或水灌注誘發。" },
        { "label": "E", "text": "頭位變換眼震 (positioning nystagmus)", "correct": true, "explain": "正確。Dix-Hallpike 藉快速躺下變換頭位誘發耳石移動，屬 positioning testing。" }
      ],
      "takeaway": "Dix-Hallpike＝頭位變換 (positioning) 眼震檢查。"
    },
    {
      "year": "111-22（舊老師）",
      "stem": "良性姿勢性眩暈做過耳石復位術後，脫落的耳石進入何部位？",
      "options": [
        { "label": "A", "text": "上半規管", "correct": false, "explain": "耳石目標不是進入另一條半規管。" },
        { "label": "B", "text": "側半規管", "correct": false, "explain": "錯誤。" },
        { "label": "C", "text": "後半規管", "correct": false, "explain": "這裡是脫落常待的位置，復位是要移出來。" },
        { "label": "D", "text": "球囊", "correct": false, "explain": "錯誤。" },
        { "label": "E", "text": "橢圓囊", "correct": true, "explain": "正確。Epley maneuver 的目的就是將掉進半規管的耳石引導回橢圓囊 (Utricle)。" }
      ],
      "takeaway": "耳石復位術是把耳石送回「橢圓囊 (Utricle)」。"
    },
    {
      "year": "111-21（舊老師）",
      "stem": "何者為 non-equilibratory co-ordination 檢查？",
      "options": [
        { "label": "A", "text": "Finger-to-nose test", "correct": true, "explain": "正確。不需下肢站立維持平衡的協調測試為 non-equilibrium coordination（如指鼻測試、畫圈、交替動作）。" },
        { "label": "B", "text": "Tandem gait test", "correct": false, "explain": "需行走維持平衡（equilibrium）。" },
        { "label": "C", "text": "Romberg test", "correct": false, "explain": "閉眼站立平衡測試（equilibrium）。" },
        { "label": "D", "text": "Stepping test", "correct": false, "explain": "即 Fukuda stepping test（equilibrium）。" },
        { "label": "E", "text": "Hopping test", "correct": false, "explain": "屬下肢平衡／功能測試。" }
      ],
      "takeaway": "秒殺法：用到腳站／走的＝Equilibrium；用手測協調＝Non-equilibrium。"
    },
    {
      "year": "111-19（舊老師）",
      "stem": "下列哪一個有關於前庭神經炎 (Vestibular neuritis) 敘述錯誤？",
      "options": [
        { "label": "A", "text": "病程以突發性的眩暈、噁心嘔吐伴隨有耳鳴或聽損等聽力症狀", "correct": true, "explain": "正確（錯誤敘述）。前庭神經炎沒有耳鳴與聽損（有聽力症狀的是迷路炎）。" },
        { "label": "B", "text": "因許多病患於發病前曾有感冒現象 (viral prodrome)，故可能肇因於某種病毒", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "臨床檢查包括聽力、前庭功能檢查及影像學檢查", "correct": false, "explain": "敘述正確。" },
        { "label": "D", "text": "有研究顯示投予類固醇 (corticosteroid) 對病情會有改善", "correct": false, "explain": "敘述正確。" }
      ],
      "takeaway": "VN 無聽損；Labyrinthitis 有聽損。"
    },
    {
      "year": "111-18（舊老師・同 110）",
      "stem": "下列哪一個有關於良性陣發型姿勢性眩暈 (BPPV) 敘述錯誤？",
      "options": [
        { "label": "A", "text": "導因於耳石 (otolith) 鬆脫進入半規管內，以上側半規管最常發生", "correct": true, "explain": "正確（錯誤敘述）。最常見為「後」半規管（90%），上半規管最少見（<1%）。" },
        { "label": "B", "text": "會引起病患有頭昏、眩暈及眼震 (nystagmus) 症狀", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "病程大部分可自行痊癒，少部分會再復發", "correct": false, "explain": "敘述正確。" },
        { "label": "D", "text": "治療方法可以 Epley maneuver 進行復健", "correct": false, "explain": "敘述正確。" }
      ],
      "takeaway": "BPPV：後管最多 (90%)、上管最少 (<1%)。"
    },
    {
      "year": "111-17（舊老師）",
      "stem": "下列哪一個有關於梅尼爾氏症 (Meniere disease) 敘述錯誤？",
      "options": [
        { "label": "A", "text": "臨床上有三項特徵 (clinical triad)：急性眩暈、耳鳴及波動性聽損 (fluctuating hearing loss)", "correct": false, "explain": "敘述正確。" },
        { "label": "B", "text": "導因於內淋巴水腫 (endolymphatic hydrops)，引起內耳失衡", "correct": false, "explain": "敘述正確。" },
        { "label": "C", "text": "多好發於 60~70 歲的老人", "correct": true, "explain": "正確（錯誤敘述）。好發於 40–60 歲（女性較多）。" },
        { "label": "D", "text": "急性發作時應採臥床休息並給予水份補充及抗暈眩藥物", "correct": false, "explain": "敘述正確。" }
      ],
      "takeaway": "梅尼爾氏症好發 40–60 歲女性。"
    },
    {
      "year": "110-4（舊老師）",
      "stem": "檢查時間不充裕時，眼震電圖檢查應該至少包括下列哪些項目？\n(1.) Saccade test, (2.) Pursuit test, (3.) Gaze nystagmus test, (4.) Spontaneous nystagmus test, (5.) Positional nystagmus test, (6.) Positioning nystagmus test, (7.) Optokinetic nystagmus test, (8.) Posturography, (9.) Caloric test, (10.) Rotational chair test",
      "options": [
        { "label": "A", "text": "1, 2, 4, 6, 8", "correct": false, "explain": "含 Posturography（步態平衡儀，非眼震圖基本項）。" },
        { "label": "B", "text": "2, 3, 4, 7, 8", "correct": false, "explain": "含 Posturography 且缺 Caloric test。" },
        { "label": "C", "text": "2, 3, 4, 8, 10", "correct": false, "explain": "含 Posturography 與 Rotational chair。" },
        { "label": "D", "text": "1, 2, 3, 4, 9", "correct": true, "explain": "正確。基本動眼評估（Saccade、Pursuit、Gaze、Spontaneous）加上核心前庭測試（Caloric test）。" },
        { "label": "E", "text": "1, 2, 5, 8, 9", "correct": false, "explain": "含 Posturography（非眼震圖核心）。" }
      ],
      "takeaway": "最精簡必做：動眼（1–4）＋ Caloric（9），排除 Posturography（8）。"
    },
    {
      "year": "110-3（舊老師）",
      "stem": "眼震電圖檢查 (electronystagmography) 中，測量病患「將有興趣物體帶至最佳視域處能力」的檢查是：",
      "options": [
        { "label": "A", "text": "Gaze test", "correct": false, "explain": "測維持穩定注視某一方向的能力。" },
        { "label": "B", "text": "Saccade test", "correct": true, "explain": "正確。跳視 (Saccade) 即眼球迅速跳轉，把周圍感興趣目標帶到黃斑部中央窩 (fovea)。" },
        { "label": "C", "text": "Optokinetic test", "correct": false, "explain": "視運動眼震（如搭車看電線桿）。" },
        { "label": "D", "text": "Pursuit test", "correct": false, "explain": "測持續平滑追蹤移動物體的能力。" },
        { "label": "E", "text": "Head shaking test", "correct": false, "explain": "搖頭誘發眼震。" }
      ],
      "takeaway": "「帶至最佳視域」＝Saccade；「連續追蹤」＝Pursuit。"
    },
    {
      "year": "110-2（舊老師）",
      "stem": "下列何者並非急性前庭神經炎病患的注視眼震特性？",
      "options": [
        { "label": "A", "text": "眼震多為水平或水平旋轉型", "correct": false, "explain": "符合周邊型眼震特性。" },
        { "label": "B", "text": "眼震方向固定", "correct": false, "explain": "符合單向固定（不隨凝視方向改變）。" },
        { "label": "C", "text": "有固視抑制現象", "correct": false, "explain": "符合周邊型可被注視抑制。" },
        { "label": "D", "text": "眼震強度以眼震快相方向注視時最大", "correct": false, "explain": "即 Alexander's law。" },
        { "label": "E", "text": "眼震之持續時間不超過 2-3 小時。", "correct": true, "explain": "正確（並非）。前庭神經炎眩暈與眼震常持續數小時至數天（前 4 小時刺激期後轉為破壞期，持續超過 2–3 小時）。" }
      ],
      "takeaway": "前庭神經炎持續數天，絕非 2–3 小時內消失。"
    },
    {
      "year": "110-1（舊老師）",
      "stem": "下列何者為生理性眼震？",
      "options": [
        { "label": "A", "text": "自發性眼震 (spontaneous nystagmus)", "correct": false, "explain": "病理性。" },
        { "label": "B", "text": "溫差眼震 (caloric nystagmus)", "correct": true, "explain": "正確。冷熱刺激正常內耳產生之生理反應。" },
        { "label": "C", "text": "頭位性眼震 (positional nystagmus)", "correct": false, "explain": "異常。" },
        { "label": "D", "text": "頭位變換性眼震 (positioning nystagmus)", "correct": false, "explain": "病理性（如 BPPV）。" },
        { "label": "E", "text": "注視眼震 (gaze nystagmus)", "correct": false, "explain": "偏移 <30° 出現屬病理性。" }
      ],
      "takeaway": "溫差眼震＝生理性眼震（109-4 重複考）。"
    },
    {
      "year": "109-4（舊老師・同 108s-19）",
      "stem": "何者為生理性眼震？",
      "options": [
        { "label": "A", "text": "自發性眼震", "correct": false, "explain": "病理性。" },
        { "label": "B", "text": "凝視眼震", "correct": false, "explain": "病理性（<30° 內）。" },
        { "label": "C", "text": "頭位眼震", "correct": false, "explain": "病理性。" },
        { "label": "D", "text": "溫差眼震", "correct": true, "explain": "正確。正常人接受冷熱刺激皆會出現符合 COWS 的溫差眼震。" },
        { "label": "E", "text": "頭位變換眼震", "correct": false, "explain": "病理性。" }
      ],
      "takeaway": "同 110-1：只有溫差眼震是生理性。"
    },
    {
      "year": "109（舊老師・BPPV 部位）",
      "stem": "良性姿勢性暈眩以何部位最多？",
      "options": [
        { "label": "A", "text": "後半規管", "correct": true, "explain": "正確。佔約 90%。" },
        { "label": "B", "text": "側半規管", "correct": false, "explain": "約 6–8%。" },
        { "label": "C", "text": "上半規管", "correct": false, "explain": "<1%。" },
        { "label": "D", "text": "橢圓囊", "correct": false, "explain": "耳石原本所在處。" },
        { "label": "E", "text": "球囊", "correct": false, "explain": "錯誤。" }
      ],
      "takeaway": "BPPV 90% 都在後半規管。"
    },
    {
      "year": "109（舊老師・同 108s）",
      "stem": "下列哪一個選項關於 BPPV 是正確的？",
      "options": [
        { "label": "A", "text": "伴隨聽損、眩暈、複視等症狀", "correct": false, "explain": "無聽損、無複視。" },
        { "label": "B", "text": "耳石鬆脫滑入半規管，以後側半規管最常見", "correct": true, "explain": "正確。" },
        { "label": "C", "text": "治療方式為 valsalva maneuver", "correct": false, "explain": "治療為 Epley maneuver，非閉氣用力。" },
        { "label": "D", "text": "大部分會一再復發，無法自行痊癒", "correct": false, "explain": "大部分可自行痊癒，僅少數復發。" }
      ],
      "takeaway": "BPPV 治療是 Epley maneuver，別和 Valsalva 搞混。"
    },
    {
      "year": "108s-20（舊老師）",
      "stem": "下列關於 Head-shaking Test，何者正確？",
      "options": [
        { "label": "A", "text": "檢驗者觀察病人行走步態", "correct": false, "explain": "那是步態／Fukuda 檢查。" },
        { "label": "B", "text": "也稱為視運動眼震檢查", "correct": false, "explain": "視運動眼震是 Optokinetic test。" },
        { "label": "C", "text": "使病人凝視在同一物體上", "correct": false, "explain": "凝視同一目標快速轉頭的是 Head Impulse Test (HIT)。" },
        { "label": "D", "text": "病患快速轉動頭部", "correct": true, "explain": "正確。快速左右搖頭數十次後停下，觀察有無潛在兩側不對稱誘發之眼震。" },
        { "label": "E", "text": "與前庭脊髓反射有關", "correct": false, "explain": "與前庭眼反射 (VOR) 有關。" }
      ],
      "takeaway": "Head-shaking test：閉眼搖頭誘發 VOR 潛在眼震。"
    },
    {
      "year": "108s-18（舊老師）",
      "stem": "下列何者並非檢查眼震運動？",
      "options": [
        { "label": "A", "text": "Saccade test", "correct": false, "explain": "動眼檢查。" },
        { "label": "B", "text": "Head thrust test", "correct": false, "explain": "測 VOR 補救跳視眼動。" },
        { "label": "C", "text": "Romberg's test", "correct": true, "explain": "正確。Romberg 測站立平衡（Equilibrium coordination），非眼球運動檢查。" },
        { "label": "D", "text": "Dix-Hallpike Maneuver", "correct": false, "explain": "誘發並觀察 BPPV 眼震。" },
        { "label": "E", "text": "Static positional test", "correct": false, "explain": "觀察靜態頭位眼震。" }
      ],
      "takeaway": "Romberg / Fukuda 測身體平衡，不測眼震。"
    },
    {
      "year": "108s-17（舊老師）",
      "stem": "下列何者和眼前庭反射無關？（多選）",
      "options": [
        { "label": "A", "text": "Positional test", "correct": false, "explain": "依舊題答案歸類為前庭相關。" },
        { "label": "B", "text": "Pursuit test", "correct": true, "explain": "正確。平滑追視屬純動眼評估，無前庭刺激。" },
        { "label": "C", "text": "Caloric test", "correct": false, "explain": "直接刺激 VOR。" },
        { "label": "D", "text": "Gaze test", "correct": true, "explain": "正確。凝視測試屬純動眼評估，無前庭刺激。" },
        { "label": "E", "text": "Head thrust test", "correct": false, "explain": "直接測 VOR。" }
      ],
      "takeaway": "Pursuit、Saccade、Gaze＝無前庭刺激之動眼評估。"
    },
    {
      "year": "106（舊老師・Caloric UW 計算）",
      "stem": "病患經溫差試驗結果，左耳灌冷水後眼震強度為每秒 24 度，溫水為 14 度；右耳灌冷水後眼震強度為每秒 20，溫水 28 度。管性麻痺率 (Vestibular paresis) 為？",
      "options": [
        { "label": "A", "text": "12%", "correct": true, "explain": "正確。代入 Jongkee's formula：UW = [(RW + RC) − (LW + LC)] / (RW + RC + LW + LC) × 100% = [(28 + 20) − (14 + 24)] / (28 + 20 + 14 + 24) × 100% = (48 − 38) / 86 × 100% = 11.6% ≈ 12%。" },
        { "label": "B", "text": "21%", "correct": false, "explain": "計算錯誤。" },
        { "label": "C", "text": "-12%", "correct": false, "explain": "右耳總和 48 大於左耳 38，(右−左) 為正值 +12%。" },
        { "label": "D", "text": "-21%", "correct": false, "explain": "計算錯誤。" }
      ],
      "takeaway": "Jongkee's formula：(右總和 − 左總和) ÷ 四數總和 × 100%。"
    },
    {
      "year": "106（舊老師・Saccade）",
      "stem": "眼震電圖檢查，測「將最有興趣物體帶進最佳視域」的檢查為？",
      "options": [
        { "label": "A", "text": "Gaze", "correct": false, "explain": "凝視穩定度。" },
        { "label": "B", "text": "Posturography", "correct": false, "explain": "平衡姿勢儀。" },
        { "label": "C", "text": "Saccade", "correct": true, "explain": "正確。同 110-3。" },
        { "label": "D", "text": "Pursuit", "correct": false, "explain": "連續平滑追蹤。" },
        { "label": "E", "text": "Head shaking test", "correct": false, "explain": "搖頭誘發眼震。" }
      ],
      "takeaway": "「帶進最佳視域」固定考 Saccade。"
    },
    {
      "year": "歷屆補充（舊老師・ABR）",
      "stem": "聽覺腦幹反應檢查 (auditory brainstem response) 可發現什麼？",
      "options": [
        { "label": "A", "text": "聽覺閾值 (hearing threshold)", "correct": false, "explain": "註：臨床上 ABR 確實亦可用於客觀評估聽覺閾值，但本堂耳鼻喉科舊題標準答案重點在 B（CPA tumor 篩檢）。" },
        { "label": "B", "text": "小腦橋腦角腫瘤 (cerebellopontine angle tumor)", "correct": true, "explain": "正確（原共筆答案）。ABR 歷年常考用於篩檢小腦橋腦角腫瘤（如聽神經瘤），具高敏感度與特異度（今年課程未提及，列為舊老師補充）。" },
        { "label": "C", "text": "腦皮質病灶 (cortical lesion)", "correct": false, "explain": "錯誤。ABR 測到的是聽神經至腦幹徑路，不及大腦皮質。" },
        { "label": "D", "text": "胼胝體病灶 (corpus callosum lesion)", "correct": false, "explain": "錯誤。" }
      ],
      "takeaway": "舊老師補充：ABR 可評估腦幹聽覺徑路與 CPA tumor（今年未講）。"
    }
  ]
};
