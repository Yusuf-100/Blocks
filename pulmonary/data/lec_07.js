window.PULM_LECTURES["07"] = {
  "meta": {
    "id": "07",
    "code": "20260929-2",
    "title": "Acute & Chronic Respiratory Failure",
    "short_title": "低血氧/高碳酸血症鑑別、A-a gradient、ARDS 與呼吸器公式/脫離",
    "teacher": "陽光耀",
    "category": 2,
    "cat_label": "類別二｜相對考古",
    "difficulty": 4,
    "recommended_years": "108–117（陽光耀醫師長年授課，考點固定但題幹與計算數字會變）",
    "exam_trend": "陽光耀教授長年授課，==考點極度固定但題幹數值與選項每年會改==，死背答案沒用，務必學會親手代公式計算！高頻必考五大支柱：{{prof:低血氧／高碳酸血症鑑別流程}}（a/A ratio、PImax、PvO2 vs VCO2）、{{prof:氧合血紅素解離曲線右移／左移}}、{{prof:DO2 公式}}、{{prof:ARDS 2012 Berlin 定義與實證治療}}（Low VT + High PEEP、Prone、非 HFOV），以及 ==呼吸器調整計算（PaCO2 × VE = 定值）與脫離指標（RSBI < 105、PImax ≤ −30、VE < 10）==。"
  },
  "sections": [
    {
      "layout": "editorial_lead",
      "title": "課程總覽與零基礎導讀：呼吸衰竭的「氧氣分壓 × 鑑別樹 × ARDS × 呼吸器公式」",
      "subtitle": "陽光耀教授｜從海平面到聖母峰，打通所有血氣方程式、低血氧/高碳酸雙鑑別樹與 ICU 呼吸器調整實戰",
      "source_ref": "PPT p.1–49｜共筆 p.36–56",
      "paragraphs": [
        "呼吸衰竭（Respiratory Failure）是指肺臟與呼吸系統無法維持正常的氣體交換，導致動脈血無法充分獲得氧氣（@@Hypoxemia: PaO2 < 60 mmHg@@），或無法有效排出代謝產生的二氧化碳（@@Hypercapnia: PaCO2 > 45 mmHg@@）。本單元是呼吸學最重視「邏輯推導與計算公式」的一堂課——老師長年授課、考點非常固定，但題幹數值與情境每年都會微調。",
        "零基礎學習只需緊抓四大支柱：① @@三大氧分壓遞減與 Shunt 效應@@（搞懂 PiO2、PAO2、PaO2 與 a/A ratio > 0.8）；② @@低血氧與高碳酸血症兩張鑑別樹@@（第一步都看 a/A，第二步低血氧看 PvO2、高碳酸看 VCO2）；③ @@ARDS 2012 Berlin 定義與肺保護治療@@；④ @@兩組萬用呼吸器公式@@（PaCO2 × VE = const 與 a/A ratio = const）。"
      ],
      "bullets": [
        {
          "head": "必背常數（考試不會給！）",
          "body": "海平面大氣壓 **PB = 760 mmHg**、人體 37°C 飽和水蒸氣壓 **PH2O = 47 mmHg**、室內空氣氧分率 **FiO2 = 0.21**。",
          "exam": true
        },
        {
          "head": "必背四大分型與血氣門檻",
          "body": "Type 1 Hypoxemic（PaO2 < 60）、Type 2 Hypercapnic（PaCO2 > 45）、Type 3 Perioperative、Type 4 Shock with hypoperfusion。",
          "exam": true
        },
        {
          "head": "三大高頻計算題型",
          "body": "① 用年齡預測室氣 PaO2 判斷有無給氧；② 用 {{past:PaCO2 × VE = 常數}} 調整 RR/VT；③ 用 {{past:a/A ratio = 常數}} 反推 FiO2（純氧係數為 1，非純氧為 1.2！）。",
          "exam": true
        },
        {
          "head": "ARDS 與解離曲線鐵律",
          "body": "ARDS 治療為 {{past:Low VT + High PEEP}}、俯臥通氣、保守輸液與 ECMO；Hb-O2 曲線右移記「三升一降」：@@Temp↑、DPG↑、PCO2↑、pH↓@@。",
          "exam": true
        }
      ],
      "exam_focus": "1. **公式計算必熟**：PiO2、年齡預測 PaO2、PAO2（區分 FiO2 <100% 乘 1.2 vs FiO2 = 100% 乘 1）、a/A ratio、PaCO2 × VE = constant。\n2. **低血氧 vs 高碳酸血症鑑別樹**：a/A 正常看 PImax（中樞 vs 神經肌肉）；a/A 異常低血氧看 **PvO2**，高碳酸看 **VCO2**。\n3. **DO2 公式與 Hb-O2 曲線右移**：DO2 不含 {{past:SvO2}}（116-30）；右移因子（113/115/117 連考）。\n4. **ARDS 定義與處置**：Berlin 四要件＋分級（P/F 300/200/100）；肺保護（低潮氣＋高 PEEP）。\n5. **脫離呼吸器與慢性處置**：RSBI < 105、PImax ≤ -30 cmH2O、VE < 10 L/min；LTOT 條件（<55 或 55–59 合併肺心症／Hct >55%）。",
      "skip_scope": "以下內容老師課堂快速帶過、跳過或註明不細考，但本講義仍完整講解並標灰：\n- **低血氧的詳細分級臨床症狀**（PaO2 60 vs <40–50 mmHg、組織缺氧秒數與無氧代謝乳酸）。\n- **缺氧性血管收縮（HPV）細部機轉**與 **CI 詳細公式**。\n- **呼吸器從負壓（鐵肺）到正壓演進與各種正壓模式**（CMV/SIMV/PS/NAVA/HFOV——老師說只需懂 PEEP）。\n- **正壓呼吸器對靜脈回流影響與併發症**（VILI/VAP/心律不整）。",
      "study_route": "依序精讀 p.3–4 建立呼吸衰竭四分型、氧分壓遞減與高海拔表 → p.5–6 補充低血氧症狀與六大成因 → p.7–9 攻克醫療鑑定例題、Shunt 曲線與 a/A vs A-a vs P/F → p.10–12 熟背低血氧鑑別樹、DO2/VCO2 與 Hb-O2 曲線 → p.13–15 打通高碳酸血症鑑別樹、死腔與急慢性 pH 代償 → p.16–17 掌握 ARDS 定義與實證治療 → p.18–20 理解呼吸器演進、PEEP 與副作用 → p.21–22 手把手演練三大計算題 → p.23 脫離指標與慢性處置 → p.24 考前總結＋23 題考古驗收。"
    },
    {
      "layout": "comparison_table",
      "title": "本章核心縮寫與常數速查表（考試不會給的數字！）",
      "subtitle": "開始學公式前先把下標 i / A / a / v 的解剖位置與三大環境常數刻進腦海",
      "source_ref": "PPT p.5–6｜共筆 p.37",
      "headers": [
        "縮寫／符號",
        "英文全名",
        "物理意義與記憶口訣",
        "標準參考值／常數"
      ],
      "rows": [
        [
          "**PiO2**",
          "Inspired O2 tension",
          "大氣吸入氧分壓（**i** = inspired），尚未進入肺泡前。",
          "海平面 **149 mmHg**"
        ],
        [
          "**PAO2 / PACO2**",
          "Alveolar O2 / CO2 tension",
          "肺泡內氣體分壓（口訣：**肺泡會充氣變大＝大寫 A**）。",
          "PAO2 約 100–110；PACO2 ≈ PaCO2"
        ],
        [
          "**PaO2 / PaCO2**",
          "Arterial O2 / CO2 tension",
          "動脈血氣體分壓（**a** = artery），已通過肺泡微血管交換。",
          "PaO2 ≥ 60；PaCO2 35–45"
        ],
        [
          "**FiO2**",
          "Inspired O2 fraction",
          "吸入氣體中氧氣所占的比例（室內空氣 21%）。",
          "**0.21**（純氧 = 1.0）"
        ],
        [
          "**PB**",
          "Barometric pressure",
          "大氣壓力（隨海拔升高而下降）。",
          "海平面 **760 mmHg**"
        ],
        [
          "**PH2O**",
          "Water vapor pressure",
          "人體 37°C 時呼吸道內的飽和水蒸氣壓（氣體吸入後必先被加濕）。",
          "**47 mmHg**（定值！）"
        ],
        [
          "**SaO2 / SvO2**",
          "Arterial / Mixed venous O2 sat",
          "動脈血／混合靜脈血的血紅素氧飽和度。",
          "SaO2 ≥ 90–97%；SvO2 ~75%"
        ],
        [
          "**CaO2 / CvO2**",
          "Arterial / Venous O2 content",
          "血液總氧含量（結合血紅素為主＋極少量游離氧）。",
          "1.34 × Hb × SaO2"
        ]
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "呼吸衰竭四大分型與三階氧分壓解剖（PiO2 → PAO2 → PaO2）",
      "subtitle": "考題固定以英文呈現四種分型；必須牢記 Type 1 與 Type 2 最常見且可能同時發生",
      "source_ref": "PPT p.3–6｜共筆 p.37–38",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_1.jpg",
          "caption": "氣體交換解剖示意圖：空氣由鼻咽喉氣管進入終末細支氣管與肺泡（alveoli），在厚度僅數微米的肺泡－微血管膜進行 O2 與 CO2 擴散交換；右下方為肺泡微血管網的掃描電子顯微鏡影像。"
        }
      ],
      "prose": "正常呼吸需要「空氣進入肺泡（通氣）」並「擴散進入肺泡微血管（換氣）」兩個步驟。一旦任一環節失靈，便會出現呼吸衰竭。",
      "bullets": [
        {
          "head": "呼吸衰竭四大分型（考試以英文命題）",
          "body": "1. **Type 1: Hypoxemic respiratory failure**（低血氧型，**最常見**）——肺臟無法獲得足夠氧氣，定義為 @@PaO2 < 60 mmHg@@。\n2. **Type 2: Hypercapnic respiratory failure**（高碳酸型，**第二常見**）——肺臟無法有效排出二氧化碳，定義為 @@PaCO2 > 45 mmHg@@。\n3. **Type 3: Perioperative respiratory failure**（圍術期型）——與手術／麻醉後肺塌陷相關。\n4. **Type 4: Shock with hypoperfusion**（休克低灌流型）——循環衰竭造成呼吸肌與全身灌流不足。\n- 重要觀念：**Type 1 與 Type 2 可同時並存**（例如嗎啡過量抑制呼吸中樞，同時吸不到氧又排不出二氧化碳）。",
          "exam": true
        },
        {
          "head": "氧氣一路遞減的三個關卡（Anatomy of Gas Exchange）",
          "body": "- **PiO2**（149 mmHg）：大氣氧氣經鼻咽喉氣管進入呼吸道，被體溫 37°C 的水氣加濕後（扣除 PH2O = 47 mmHg）。\n- **PAO2**（~100–110 mmHg）：進入肺泡後與代謝排出之 CO2 混合，氧分壓進一步衰減。\n- **PaO2**（~80–100 mmHg）：通過肺泡—微血管膜進入體循環動脈血，因存在少量正常生理分流（Qs/Qt < 5%），略低於 PAO2。"
        }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "吸入氧分壓公式與高海拔環境對照表（PiO2 = FiO2 × [PB − PH2O]）",
      "subtitle": "為何高山上氧氣百分比仍是 21%，人卻會缺氧？為何飛機失壓必須先幫自己戴面罩？",
      "source_ref": "PPT p.7–8｜共筆 p.38",
      "headers": [
        "地點",
        "海拔 (m)",
        "大氣壓 PB (mmHg)",
        "PiO2 計算式 (mmHg)",
        "生理與飛行醫學意義"
      ],
      "rows": [
        [
          "死海（Dead Sea）",
          "−420 / −402",
          "800",
          "(800−47)×0.21 = **158**",
          "地表最低處，大氣壓與 PiO2 最高。"
        ],
        [
          "海平面／台北",
          "0 / 8",
          "760",
          "(760−47)×0.21 = **149**",
          "標準海平面基準值（必背常數）。"
        ],
        [
          "玉山主峰",
          "3,952",
          "464",
          "(464−47)×0.21 = **88**",
          "氧分壓明顯下降，登山易出現高山反應。"
        ],
        [
          "聖母峰基地營",
          "5,500",
          "380",
          "(380−47)×0.21 = **69**",
          "@@已接近人類極限（低血氧標準 PaO2 < 60）@@；須預先適應訓練，肺病患者不宜前往。"
        ],
        [
          "聖母峰頂",
          "8,850",
          "263",
          "(263−47)×0.21 = **45**",
          "遠低於生存閾值，必須全程攜帶氧氣瓶。"
        ],
        [
          "客機巡航高度（外部）",
          "10,000",
          "200",
          "(200−47)×0.21 = **32**",
          "人類完全無法生存！失壓時會極速缺氧昏迷。"
        ],
        [
          "客機機艙（加壓後）",
          "模擬 2,000",
          "570",
          "(570−47)×0.21 = **110**",
          "仍低於海平面 149，慢性肺病患者搭機前須評估是否自備氧氣。"
        ]
      ],
      "footer": {
        "kind": "basic",
        "title": "飛機氧氣面罩的生理鐵律",
        "body": "在 10,000 公尺高空一旦機艙失壓，外界 PiO2 瞬間掉到 **32 mmHg**，大腦皮質會在幾秒內喪失判斷力與意識。因此安全須知規定**必須先替自己戴上氧氣面罩**維持清醒，才有能力協助孩童或同行者。"
      }
    },
    {
      "layout": "contrast_columns",
      "title": "低血氧（Hypoxemia）的臨床症狀、嚴重度閾值與組織缺氧後果",
      "subtitle": "PPT 有載明但課堂老師跳過，完整列出以建立臨床警覺與完整生理連結",
      "source_ref": "PPT p.9, 18｜共筆 p.39, 43",
      "low_priority": true,
      "columns": [
        {
          "title": "PaO2 60 mmHg 與 < 40–50 mmHg 的全身表現（老師跳過）",
          "bullets": [
            {
              "head": "警戒線：PaO2 60 mmHg ≈ SaO2 90%",
              "body": "臨床上常用 **SpO2 / SaO2 90%** 作為有無缺氧的門檻。此時出現：\n- 判斷力與認知表現下降（Impairment of mental performance）\n- 視覺敏銳度模糊（Visual acuity impairment）\n- 輕微換氣過速（Mild hyperventilation）",
              "low_priority": true
            },
            {
              "head": "嚴重低血氧：PaO2 < 40–50 mmHg",
              "body": "- **中樞神經**：高山症頭痛、嗜睡（somnolence）、意識模糊、抽搐（convulsions）、視網膜出血與永久性腦損傷。\n- **心血管與腎臟**：先興奮交感神經（心跳快、高血壓）→ 後受壓力受器反射引發副交感（心跳慢、低血壓）→ 導致心衰竭、腎功能障礙、鈉滯留與蛋白尿。",
              "low_priority": true
            },
            {
              "head": "長期低血氧 → 肺動脈高壓（PH）",
              "body": "原本局部肺泡缺氧會觸發血管收縮避免 shunt；但若**所有肺泡皆長期缺氧**，全肺動脈一起收縮便會導致肺高壓，體液滲出則引發高海拔肺水腫（HAPE）。",
              "low_priority": true
            }
          ]
        },
        {
          "title": "組織缺氧（Tissue Hypoxia）時間軸與乳酸酸中毒",
          "bullets": [
            {
              "head": "最脆弱兩大器官：CNS 與心肌",
              "body": "腦部與心臟耗氧極高，對缺氧完全沒有緩衝空間。",
              "low_priority": true
            },
            {
              "head": "缺氧倒數三關卡（PPT p.18）",
              "body": "- **4–6 秒**：大腦皮質功能受損（Loss of cortex function）\n- **10–20 秒**：意識喪失（Loss of consciousness）\n- **3–5 分鐘**：發生不可逆神經傷害（Irreversible changes）",
              "low_priority": true
            },
            {
              "head": "代謝路徑切換",
              "body": "有氧呼吸（Aerobic）→ 無氧糖解（Anaerobic glycolysis）→ **乳酸（lactic acid）大量堆積** → 導致**代謝性酸中毒（metabolic acidosis）**與細胞損傷。",
              "low_priority": true
            }
          ]
        }
      ]
    },
    {
      "layout": "criteria_checklist",
      "title": "低血氧（Hypoxemia）的六大病理成因與偵測方式",
      "subtitle": "考題核心：先把原因分成「氣體沒進來／交換不均／分流／搬運不夠／擴散膜變厚」",
      "source_ref": "PPT p.10–11｜共筆 p.39–40, 53",
      "criteria_meta": "造成低血氧（PaO2 < 60 mmHg）的完整病因分類（PPT p.10–11 必背）",
      "bullets": [
        {
          "head": "1. Low inspired PO2（吸入氧分壓過低）",
          "body": "高海拔環境大氣壓下降（PB↓），例如登山與未加壓高空，環境本身就沒有足夠氧分壓。"
        },
        {
          "head": "2. Hypoventilation（肺泡換氣不足）",
          "body": "新鮮空氣吸進來的總量不夠（如中樞藥物抑制、腦幹病變、神經肌肉疾病），特色是 @@a/A ratio 正常（> 0.8）且伴隨 PaCO2 上升@@。"
        },
        {
          "head": "3. V/Q mismatch（通氣—灌流不匹配，最常見！）",
          "body": "肺部疾病導致有通氣的肺泡沒血流、或有血流的肺泡沒通氣。見於@@阻塞型肺病（COPD／氣喘）、限制型肺病與 ARDS@@。",
          "exam": true
        },
        {
          "head": "4. Shunt / CHF（右向左動靜脈分流／心衰竭）",
          "body": "血流經過完全失去換氣能力的肺泡（肺塌陷／實質化）或心肺異常分流，直接混入動脈血。心衰竭造成心輸出量不足，亦使靜脈血氧極低並加劇低血氧。"
        },
        {
          "head": "5. Anemia（貧血）",
          "body": "血紅素（Hb）濃度下降導致攜氧總量（DO2）不足（注意：貧血時 PaO2 本身可能正常，但組織缺氧！）。"
        },
        {
          "head": "6. Alveolar-capillary diffusion impairment（擴散障礙）",
          "body": "典型如@@特發性肺纖維化（IPF）@@，肺泡—微血管膜變厚導致氧氣難以擴散進入微血管（運動時血氧下降更明顯）。"
        },
        {
          "head": "臨床偵測三大徵象與兩大計算公式",
          "body": "- **臨床觀察**：發紺（cyanosis）、心搏過速（tachycardia）、意識混亂（mental confusion）。\n- **年齡預測室氣正常 PaO2**：`PaO2 = 100.1 − (0.323 × age)`（年齡越大，正常動脈氧分壓越低）。\n- **肺泡氣體方程式（PAO2）**：\n  - 非純氧（FiO2 < 100%）：`PAO2 ≈ FiO2 × (PB − PH2O) − 1.2 × PACO2`\n  - **純氧（FiO2 = 100% = 1）**：`PAO2 ≈ 1 × (PB − PH2O) − PACO2`（!!係數改為 1，不是 1.2!!）"
        }
      ]
    },
    {
      "layout": "pathway_steps",
      "title": "經典實戰演練 #1：醫療鑑定（75 歲病人有無給氧？氣體交換正常嗎？）",
      "subtitle": "陽光耀教授連續多年點名的重要題型——一步一步代入年齡公式與 a/A ratio",
      "source_ref": "PPT p.12｜共筆 p.40",
      "prose": "題目情境：一位 **75 歲病人**，ABG 測得 **PaO2 = 95 mmHg、PaCO2 = 40 mmHg**。請回答以下兩個臨床鑑定問題：",
      "steps": [
        {
          "step_label": "問題 (1)",
          "title": "請問這組數據正常嗎？病人此時是否有「偷用氧氣」？",
          "detail": "1. 代入室氣（FiO2 = 0.21）正常理論值公式：`PaO2 = 100.1 − (0.323 × 75) = 100.1 − 24.2 =` **75.9 mmHg**。\n2. 判讀：病人實際測得 PaO2 為 **95 mmHg**，遠高於 75 歲在室氣下可能達到的理論值 75.9 mmHg！\n3. 結論：**當時病人一定有使用額外氧氣**，不能單看數字 95 就誤以為他肺功能超級好。"
        },
        {
          "step_label": "問題 (2)",
          "title": "若證實當時使用 Nasal cannula 3 L/min（FiO2 ≈ 32%），氣體交換正常嗎？",
          "detail": "1. 看到「氣體交換功能」立刻想到計算 **a/A ratio（PaO2 / PAO2）**。\n2. 因 FiO2 = 0.32 < 100%，係數使用 **1.2**：`PAO2 = 0.32 × (760 − 47) − 1.2 × 40 = 228.2 − 48 =` **180 mmHg**。\n3. 計算交換比例：`a/A ratio = 95 / 180 =` **0.52**（正常應 **> 0.8**，代表至少 80% 肺泡氧氣能擴散進動脈血）。\n4. 結論：病人實際交換效率僅 52%（<< 0.8），**氣體交換功能嚴重異常（存在 V/Q mismatch）**！"
        }
      ],
      "footer": {
        "kind": "exam",
        "title": "計算防呆口訣：FiO2 ≠ 1 乘 1.2；FiO2 ＝ 1 乘 1！",
        "body": "此外，在實務計算中我們通常直接假設 **PACO2 ≈ PaCO2**（兩者極為接近）；而 **PB − PH2O = 760 − 47 = 713 mmHg** 這個數字建議直接記熟，考場計算快一倍！"
      }
    },
    {
      "layout": "figure_study",
      "title": "Shunt（動靜脈分流）：為何吸 100% 純氧救不回來？為何不太影響 CO2？",
      "subtitle": "理解 Shunt 曲線與缺氧性血管收縮（HPV），就懂 ICU 裡為何有些低血氧病人越給氧越無效",
      "source_ref": "PPT p.13–14｜共筆 p.41, 53",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_07_fig_2.jpg",
          "caption": "給予 100% 純氧時 Shunt 對血氧的影響：正常微血管血氧含量已達解離曲線平坦區，即便大幅提升 PO2 也無法多帶多少氧；一旦混入低血氧的分流（shunt）血液，會直接拉低動脈血氧分壓且難以單靠給氧完全矯正。"
        },
        {
          "image": "lec_07_fig_3.jpg",
          "caption": "分流比例（% Shunt）對 PaO2 與 PaCO2 的影響：隨著 Shunt 增加，PaO2 急速下降；PaCO2 則因 CO2 溶於血漿運送、不依賴血紅素且具緩衝系統，通常在 Shunt > 40% 以上才明顯上升。"
        }
      ],
      "panel_title": "Shunt 兩大必考生理特性",
      "prose": "正常狀況下，所有流經肺微血管的血液都應該遇到通氣良好的肺泡完成充氧。若某部分肺泡塌陷或灌滿液體，流過該區的靜脈血完全沒拿到氧氣便直接回流左心，這段「無效血流」占心輸出量的比例稱為 **Shunt fraction（Qs/Qt，正常 < 0.05）**。",
      "bullets": [
        {
          "head": "為什麼 100% 純氧救不了大比例 Shunt？",
          "body": "經過正常肺泡的血液早已位於 Hb-O2 解離曲線的**平坦區（飽和度近 100%）**，就算吸入 100% 純氧也只能多溶解極少量氧氣，根本無法補償來自 Shunt 血管的低氧血！一旦 **Shunt 達到 50%**，怎麼拉高 FiO2，PaO2 曲線都幾乎躺平不動。"
        },
        {
          "head": "為何 Shunt 大幅拉低 PaO2，卻不太影響 PaCO2？",
          "body": "如右圖所示，PaO2 隨 shunt 上升急速墜落；但 **PaCO2 通常要到 shunt > 40% 才會開始明顯升高**。原因在於 **CO2 主要溶於血漿與轉化為碳酸氫根（HCO3⁻）運送**，擴散極快且不依賴血紅素結合飽和上限，健康肺泡代償性多換氣即可輕易排掉多餘 CO2！"
        },
        {
          "head": "缺氧性血管收縮（Hypoxic Vasoconstriction，老師灰字補充）",
          "body": "當微血管流經不含氧氣的塌陷肺泡時，會自動收縮將血流改道至正常肺泡以減少 shunt，這是肺循環關鍵的保護機制；但長期全面缺氧會造成全肺血管持續收縮，最終演變為肺動脈高壓（PH）。",
          "low_priority": true
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "V/Q 不匹配評估指標大PK：a/A ratio vs A-a gradient vs P/F ratio vs PvO2",
      "subtitle": "為什麼臨床現在愛用 a/A ratio 而不愛看 A-a gradient？記清各指標的專屬用途！",
      "source_ref": "PPT p.15–16｜共筆 p.41–42",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_4.jpg",
          "caption": "FiO2 對 A-a gradient 與 a/A ratio 的影響比較：當吸入氧氣濃度 FiO2 由 21% 增至 100%，A-a gradient 由 15 mmHg 一路飆升至 60 mmHg；反觀 a/A ratio（PaO2/PAO2）幾乎維持在 0.85 左右穩定不變。"
        }
      ],
      "panel_title": "四大氧合指標比較與臨床定位",
      "prose": "四個指標都在衡量肺部氣體交換效率，但適用場景與受吸入氧濃度（FiO2）干擾的程度完全不同：",
      "bullets": [
        {
          "head": "1. a/A ratio（PaO2 / PAO2）：正常 > 0.8（相對值）",
          "body": "代表肺泡氧氣有 80% 以上成功進入動脈血。最大優點是**對同一名病人幾乎為定值，不受 FiO2 調整干擾**！評估低血氧／高碳酸血症原因與反推 FiO2 時皆使用它。",
          "exam": true
        },
        {
          "head": "2. A-a gradient（PAO2 − PaO2）：正常 < 20 mmHg（絕對值）",
          "body": "缺點是**數值會隨 FiO2 升高而劇烈放大**（如圖所示，同一病人 FiO2 21% 時可能 15，吸 100% 純氧時飆升到上百），因此現在較少用來單獨追蹤跨 FiO2 的變化。"
        },
        {
          "head": "3. P/F ratio（PaO2 / FiO2）：正常 > 350 mmHg",
          "body": "快速反映交換效率（例：FiO2 0.2、PaO2 100 → P/F = 500 正常；FiO2 1.0、PaO2 100 → P/F = 100 極度嚴重）。**ARDS 分級與脫離呼吸器評估專門使用 P/F ratio！**"
        },
        {
          "head": "4. Shunt fraction（Qs/Qt < 0.05）與 PvO2（> 40 mmHg）",
          "body": "`PvO2 = k × (DO2 / VO2)`，反映全身組織**「氧氣輸送（DO2）相對於消耗（VO2）」是否充足**；送得少或耗太多，PvO2 都會掉下來！"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "{{prof:低血氧（Hypoxemia）鑑別診斷流程樹}}",
      "subtitle": "考場看到 ABG 情境題（如 116-29 ILD、117-30 COPD、115-34 藥物過量）就走這棵樹",
      "source_ref": "PPT p.17｜共筆 p.42, 54",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_5.jpg",
          "caption": "低血氧（Hypoxemia）鑑別診斷表：先看 a/A PO2。若正常（> 0.8）屬肺泡換氣不足，再看 PImax 區分中樞問題（正常）與神經肌肉病變（低）；若異常（< 0.8）屬 V/Q mismatch，再看 PvO2 區分單純肺部交換異常（正常）與 DO2/VO2 失衡（低）。"
        }
      ],
      "panel_title": "兩步鎖定低血氧真兇",
      "prose": "遇到低血氧患者（PaO2 < 60 mmHg），依序問兩個問題就能把原因精準分類：",
      "bullets": [
        {
          "head": "第一步：算 a/A PO2 ratio（肺泡換氣交換正不正常？）",
          "body": "- **若正常（> 0.8）**：肺泡膜沒壞，問題出在「吸入的總空氣量太少」（@@Alveolar hypoventilation@@）！\n  - 接著測 **PImax（最大吸氣壓）**：若 **PImax 正常** → 呼吸肌有力，屬@@中樞換氣不足（Central hypoventilation：安眠藥／鴉片類過量、腦幹病變）@@；若 **PImax 異常偏低** → @@神經肌肉疾病（MG、GBS、脊髓病變）@@導致潮氣容積太小。"
        },
        {
          "head": "第二步：若 a/A PO2 異常（< 0.8）→ 確定有 V/Q mismatch！",
          "body": "接著抽血看 **混合靜脈血氧 PvO2**：\n- **PvO2 正常（> 40 mmHg）**：全身輸送與消耗平衡，純粹是@@肺部氣體交換異常（V/Q mismatch）@@。\n- **PvO2 偏低（< 40 mmHg）**：合併 **DO2 / VO2 失衡**！分為兩大原因：① **DO2 下降**（低心輸出量心衰、嚴重貧血）；② **VO2 暴增**（高代謝狀態、敗血症、發燒）。"
        }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "氧氣與二氧化碳運輸核心參數表（DO2、VO2、VCO2 與 RQ）",
      "subtitle": "116-30 必考鐵律：氧氣輸送量 DO2 公式內「絕不含 SvO2」！",
      "source_ref": "PPT p.18–19｜共筆 p.43–44",
      "headers": [
        "參數名稱",
        "符號",
        "公式",
        "臨床意義與常見陷阱"
      ],
      "rows": [
        [
          "動脈／靜脈氧含量",
          "CaO2 / CvO2",
          "`1.34 × Hb × SaO2`（靜脈用 SvO2）",
          "血液每 100 mL 攜帶的氧氣量（以血紅素結合為主）。"
        ],
        [
          "**氧氣輸送量**\n（O2 delivery）",
          "**DO2**",
          "`CI × 13.4 × Hb × SaO2`\n（或 `Q × CaO2`）",
          "**貧血、低心輸出、SaO2↓** 皆會使 DO2 下降！!!不含 {{past:SvO2}}（116-30 正解）!!。"
        ],
        [
          "**氧氣消耗量**\n（O2 uptake）",
          "**VO2**",
          "`CI × 13.4 × Hb × (SaO2 − SvO2)`\n（或 `Q × [CaO2 − CvO2]`）",
          "動靜脈血氧飽和度差越大代表組織消耗越多（如發燒、敗血症高代謝）。"
        ],
        [
          "氧氣萃取率",
          "O2ER",
          "`VO2 / DO2`",
          "反映組織從血液「抓走」氧氣的比例。"
        ],
        [
          "**二氧化碳排除率**\n（CO2 elimination）",
          "**VCO2**",
          "`Q × (CvCO2 − CaCO2)`\n正常 **90–130 L/min/m²**",
          "靜脈 CO2 高於動脈故為 **Cv − Ca**；CO2 不靠 Hb 運送，不用 1.34 × Hb！"
        ],
        [
          "呼吸商",
          "RQ",
          "`VCO2 / VO2`",
          "反映體內代謝碳水化合物／脂肪比例。"
        ]
      ],
      "footer": {
        "kind": "basic",
        "title": "CI（心臟指數）補充（老師未細講公式，供參考）",
        "body": "CI（Cardiac Index）= 心輸出量（CO）÷ 體表面積（BSA）。老師課堂僅強調 DO2 與 **Cardiac output**、**Hb**、**SaO2** 三大因素相關；單位換算（1.34 × 10 = 13.4）在考題常作為常數不單獨考計算。"
      }
    },
    {
      "layout": "figure_study",
      "title": "氧合血紅素解離曲線（Hb-O2 Dissociation Curve）——連年必考！",
      "subtitle": "113、115、117 連續考出「何者不會使曲線右移？」——背熟「三升一降」一秒作答",
      "source_ref": "PPT p.20｜共筆 p.44, 54",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_6.jpg",
          "caption": "血紅素－氧合解離曲線（Hb-O2 dissociation curve）：動脈端 PO2 100 對應飽和度 ~97%，靜脈端 PO2 40 對應 ~75%，而臨床缺氧警戒線 PaO2 60 mmHg 約對應 SaO2 90%。當 Temp↑、2,3-DPG↑、PaCO2↑ 或 pH↓ 時，曲線右移促使組織釋放更多氧氣。"
        }
      ],
      "panel_title": "曲線右移 vs 左移生理意義",
      "prose": "S 形曲線呈現「高 PO2 區平坦（肺部就算氧分壓稍降也能幾乎吸滿氧）、低 PO2 區陡峭（組織端只要分壓微降就能一次大量卸下氧氣）」的精巧設計。臨床警戒點：@@PaO2 = 60 mmHg 對應 SaO2 = 90%@@；低於 60 mmHg 後血氧飽和度會像懸崖般急墜！",
      "bullets": [
        {
          "head": "曲線「右移（Shift to the right）」＝ 更容易釋氧給組織！",
          "body": "代表在同樣的動脈 PO2 下，血紅素對氧的親和力下降，主動把更多氧氣「丟給」急需氧氣的組織（如運動中肌肉、缺氧酸中毒器官）。**四大必背因子（三升一降）**：\n1. {{past:Temp ↑}}（發燒、體溫升高）\n2. {{past:2,3-DPG ↑}}（無氧呼吸／慢性缺氧產物）\n3. {{past:PaCO2 ↑}}（高碳酸血症）\n4. {{past:pH ↓}}（酸中毒）",
          "exam": true
        },
        {
          "head": "曲線「左移（Shift to the left）」＝ 緊抓氧氣不放！",
          "body": "正好相反：低體溫（Temp↓）、{{past:2,3-DPG ↓}}（如輸入大量舊庫血，113/115/117 連續正解！）、低碳酸（PaCO2↓）、鹼中毒（pH↑）、以及胎兒血紅素（HbF）與一氧化碳中毒（CO）。"
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "高碳酸血症（Hypercapnia）三大成因與換氣不足效應",
      "subtitle": "PaCO2 > 45 mmHg：一旦肺泡換氣量下降，CO2 上升與 O2 墜落會同時引爆！",
      "source_ref": "PPT p.22–24｜共筆 p.45",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_7.jpg",
          "caption": "肺泡換氣量（Alveolar ventilation）與血氣關係圖：當換氣量由正常 5 L/min 下降時，肺泡 PCO2 急速上升，同時 PAO2 與血氧飽和度（O2 saturation）大幅下跌，顯示換氣不足會同時引發 Type 1 與 Type 2 呼吸衰竭。"
        }
      ],
      "prose": "當動脈血 **PaCO2 > 45 mmHg** 即定義為高碳酸血症（Type 2 呼吸衰竭）。所有原因可歸納為三大主軸：",
      "bullets": [
        {
          "head": "1. 二氧化碳生成增加（Increased CO2 production）",
          "body": "例如**高代謝狀態（hypermetabolism）**、敗血症高燒、過度餵食碳水化合物（overfeeding）或有機酸中毒。"
        },
        {
          "head": "2. 肺泡換氣不足（Alveolar Hypoventilation）",
          "body": "- **中樞神經系統異常**：藥物過量抑制呼吸中樞（鴉片類 **opiates / morphine**、巴比妥類 barbiturate）、腦幹中風或病變（特色：**呼吸變慢、聽診乾淨**，113-44/115-34）。\n- **周邊神經肌肉／胸壁異常**：Guillain-Barré syndrome（GBS）、重症肌無力（MG）、嚴重脊柱側彎或胸壁畸形。"
        },
        {
          "head": "3. V/Q mismatch（阻塞性氣道疾病）",
          "body": "如重度 **COPD**、重度氣喘急性惡化（特色：**呼吸急促、聽診見喘鳴音 wheeze**，112-47/117-30），氣道阻塞導致二氧化碳吐不出去。"
        },
        {
          "head": "為何 Type 1 與 Type 2 常並存？（Hypoventilation effect）",
          "body": "由右圖可見，只要肺泡換氣量低於正常 5 L/min，**PCO2 升高的同時 PO2 會急速下墜**，代表吸不進新氧與排不出 CO2 是同步發生的！"
        }
      ]
    },
    {
      "layout": "comparison_table",
      "title": "死腔概念（Deadspace）與 CO2 通氣—灌流評估指標",
      "subtitle": "記熟兩條黃金標準：VD/VT < 0.5 與 PCO2 × VE < 300 mmHg·L/min",
      "source_ref": "PPT p.25–26｜共筆 p.46",
      "headers": [
        "指標名稱",
        "正常參考值",
        "公式與物理意義",
        "臨床考試重點"
      ],
      "rows": [
        [
          "**Deadspace / Tidal volume**\n（死腔比例）",
          "**VD/VT < 0.5**\n（< 50%）",
          "`VD/VT = 1 − (PECO2 / PACO2)`\n（公式僅參考，重點記至少 50% 潮氣容積須參與氣體交換）",
          "含**解剖無效腔**（鼻咽喉氣管至終末細支氣管）與**肺泡無效腔**（疾病造成無法換氣的肺泡）。"
        ],
        [
          "**PaCO2 × 每分鐘換氣量**",
          "**< 300 mmHg·L/min**",
          "`PaCO2 × VE = constant`\n（`VE = RR × VT`）",
          "**核心計算常數**！換氣量越多，CO2 排出越多、PaCO2 越低（成反比）。"
        ],
        [
          "**CO2 排除率**\n（VCO2）",
          "**90–130 L/min/m²**",
          "`Q × (CvCO2 − CaCO2)`",
          "用來區分高碳酸血症併 a/A 異常時，究竟是純換氣問題還是代謝製造過多 CO2。"
        ]
      ]
    },
    {
      "layout": "figure_study",
      "title": "{{prof:高碳酸血症（Hypercapnia）鑑別樹}}與急性／慢性 pH 代償",
      "subtitle": "和低血氧鑑別樹只差左下角「PvO2 換成 VCO2」；急慢性看腎臟有沒有時間代償 HCO3⁻",
      "source_ref": "PPT p.27, 29｜共筆 p.46–47, 54",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_07_fig_8.jpg",
          "caption": "高碳酸血症（Hypercapnia）鑑別診斷表：a/A 正常（> 0.8）同樣看 PImax（區分中樞 vs 神經肌肉）；但若 a/A 異常（< 0.8）則改看 CO2 排除率 VCO2（正常為單純 V/Q mismatch；過高提示高代謝／過度餵食／有機酸中毒）。"
        },
        {
          "image": "lec_07_fig_9.jpg",
          "caption": "動脈血 pH 與 PaCO2 變化斜率圖：急性高碳酸血症（上方陡線）因腎臟尚未代償，pH 會劇烈下降；慢性高碳酸血症（下方緩線）因腎臟有數小時至數天時間回收 bicarbonate 代償，pH 變化較小甚至趨近正常。"
        }
      ],
      "panel_title": "雙鑑別樹對照 ＆ 急慢性判斷",
      "prose": "把左圖與 p.10 低血氧鑑別樹並排對照，兩者架構高達 90% 相同：",
      "bullets": [
        {
          "head": "高碳酸血症鑑別兩步驟",
          "body": "- **第一步（相同）**：看 **a/A PO2**。若正常（> 0.8）屬單純換氣不足 → 測 **PImax** 區分中樞抑制（正常）vs 神經肌肉病變（低）。\n- **第二步（差異在這！）**：若 **a/A < 0.8**（有 V/Q mismatch）→ 低血氧看 **PvO2**；高碳酸血症則改看 **VCO2**！若 VCO2 正常＝純氣體交換問題；若 **VCO2 過高**＝可能是@@高代謝狀態、過度餵食碳水化合物（Overfeeding）或有機酸中毒（Organic acidosis）@@。",
          "exam": true
        },
        {
          "head": "急性 vs 慢性高碳酸血症：看 pH 與 HCO3⁻！",
          "body": "- **急性累積（紅線陡峭）**：腎臟來不及回收 HCO3⁻（代償需數小時到數天），因此 **PaCO2 升高＋pH 劇烈下降**（HCO3⁻ 正常）。\n- **慢性累積（綠線平緩）**：腎臟已充分保留 HCO3⁻ 緩衝，因此 **PaCO2 雖高，但 pH 接近正常**（伴隨 **HCO3⁻ 代償性升高**）。"
        }
      ]
    },
    {
      "layout": "criteria_checklist",
      "title": "急性呼吸窘迫症候群（ARDS）：病生理與 2012 Berlin 定義",
      "subtitle": "四大診斷條件與輕中重 P/F 分級（特別留意：ARDS 看 P/F，不看 a/A！）",
      "source_ref": "PPT p.30–31｜共筆 p.48, 55",
      "criteria_meta": "常見誘因：創傷、吸入性肺炎、敗血症、休克、大量輸血（TRALI）、急性胰臟炎、火災濃煙／溺水",
      "bullets": [
        {
          "head": "ARDS 兩期病理演變",
          "body": "- **早期（滲出期）**：肺泡—微血管膜受損，導致肺間質與肺泡水腫、蛋白液與細胞碎片堆積、第二類肺泡細胞受損（表面張力素不足）、@@透明膜（hyaline membrane）@@與斑塊狀肺塌陷（patchy atelectasis）。\n- **晚期（纖維增生期）**：肺部組織逐漸進行纖維母細胞增生（fibroproliferation）與機化（organization）。"
        },
        {
          "head": "{{prof:2012 Berlin Definition 四大必要條件}}",
          "body": "1. **時間點（Timing）**：明確臨床事件後 **1 週內**發生，或出現新的／惡化的呼吸症狀（例：神經肌肉病變三年後肺水腫 → **不是 ARDS**；肺炎三天後呼吸衰竭 → **是 ARDS**）。\n2. **胸部影像（Chest imaging）**：雙側肺部浸潤（bilateral opacities），無法完全被肋膜積液、肺塌陷或結節解釋。\n3. **水腫來源（Origin of edema）**：無法完全以心臟衰竭或體液過多解釋；若無明確 ARDS 危險因子，須做**心臟超音波等客觀檢查排除靜水壓性（心因性）肺水腫**。\n4. **氧合分級（Oxygenation，皆須在 PEEP 或 CPAP ≥ 5 cmH2O 下測量）**：\n   - **Mild（輕度）**：`200 < P/F ≤ 300 mmHg`\n   - **Moderate（中度）**：`100 < P/F ≤ 200 mmHg`\n   - **Severe（重度）**：`P/F ≤ 100 mmHg`（給純氧 PaO2 仍 ≤ 100，極度危急！）",
          "exam": true
        }
      ],
      "trap": {
        "kind": "exam",
        "title": "考古情境秒殺訣竅（116-29、117-30、113-44）",
        "body": "- **慢性支氣管炎／COPD 惡化**：喘＋wheeze＋PaO2 50＋PaCO2 60。\n- **ILD**：喘＋雙側下肺 **Velcro rales**＋PaO2 64/PaCO2 33（P/F = 64/0.21 ≈ 305 > 300，排除 ARDS）。\n- **藥物過量換氣不足**：意識不清＋**呼吸慢＋聽診乾淨**＋PaO2 低＋PaCO2 高。"
      }
    },
    {
      "layout": "figure_study",
      "title": "ARDS 實證治療策略與俯臥通氣（Prone Position）機轉",
      "subtitle": "117-31 必考鐵律：絕不可給 High tidal volume 與 Low PEEP！",
      "source_ref": "PPT p.32–33｜共筆 p.48, 55",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_10.jpg",
          "caption": "仰臥（Supine）vs 俯臥（Prone）通氣機轉（CMAJ 2020）：仰臥時心臟縱膈與腹部器官向下壓迫背側下肺葉造成肺塌陷；改為俯臥後大幅減輕心臟與腹腔壓迫，使背側肺泡重新打開、胸壁順應性更均勻，改善氧合。"
        }
      ],
      "panel_title": "四大實證治療支柱",
      "prose": "ARDS 治療的核心哲學不是「硬把氧氣灌進去」，而是在維持生命的前提下**保護尚未壞掉的健康肺泡**，避免呼吸器造成二度傷害（VILI）。",
      "bullets": [
        {
          "head": "1. Protective lung strategy（肺保護通氣策略）",
          "body": "- {{past:Low tidal volume（低潮氣容積）}}：避免正常肺泡被過度撐爆（防止 volutrauma / barotrauma）。\n- {{past:High PEEP（高吐氣末正壓）}}：防止已經脆弱且缺表面張力素的肺泡在吐氣末反覆塌陷張開（防止 atelectrauma）。",
          "exam": true
        },
        {
          "head": "2. Prone position ventilation（俯臥通氣）",
          "body": "將患者翻轉成臉朝下（趴姿），可大幅減輕**心臟縱膈與腹腔器官壓迫背側下肺葉**，使原本塌陷但血流豐富的背側肺泡重新打開，顯著改善 V/Q 匹配與氧合。"
        },
        {
          "head": "3. Conservative fluid strategy（保守輸液策略）",
          "body": "在血流動力穩定前提下適度限水／利尿，減少肺間質與肺泡水腫。"
        },
        {
          "head": "4. ECMO（葉克膜體外維生系統）",
          "body": "當嚴重 ARDS 連最大呼吸器支持都無法維持基本氧合時，作為挽救性橋接治療讓肺臟休息。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "呼吸衰竭治療總原則、呼吸器演進與 PEEP 生理機制",
      "subtitle": "從早期負壓「鐵肺」到現代正壓呼吸器；PEEP 是老師點名唯一要搞懂的呼吸器模式概念",
      "source_ref": "PPT p.34–43｜共筆 p.49–50, 56",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_07_fig_11.jpg",
          "caption": "吐氣末正壓（PEEP）防止肺泡塌陷示意圖：肺損傷／肺水腫使表面張力素（surfactant）不足導致吐氣末肺泡塌陷（collapse）；施加 PEEP 可維持肺泡半擴張狀態（recruitment），減少反覆張合造成的機械傷害。"
        }
      ],
      "panel_title": "治療原則與 PEEP 核心機制",
      "prose": "處理呼吸衰竭首先針對根本病因（暢通氣道、感染用抗生素、心衰用強心劑）；氣體交換支持則依問題分流：**低血氧 → 氧氣治療（O2 therapy）**、**高碳酸血症 → 呼吸器支持（ventilation support）**。",
      "bullets": [
        {
          "head": "呼吸器三大分類（演進概念）",
          "body": "- **依壓力**：早期為@@負壓呼吸器（Iron lung 鐵肺，1931 Drinker、1952 小兒麻痺流行）@@，患者躺進密閉太空艙靠抽真空擴張胸壁；現代已全面改採**正壓呼吸器**。\n- **依形式與媒介**：**侵入性**（氣管插管／氣切）vs **非侵入性 NIPPV**（面罩型 BiPAP / V-PAP / Nasal CPAP，免插管）。"
        },
        {
          "head": "{{prof:PEEP（Positive End-Expiratory Pressure）}}",
          "body": "正常肺泡有表面張力素保護，吐氣末只會變小不會扁掉；但肺水腫或 ARDS 時表面張力素不足，吐氣末肺泡會整個塌陷，下次吸氣需極大壓力才能再撐開。施加 **PEEP（維持 > 1 atm 正壓）** 能讓肺泡保持半擴張狀態、防止反覆塌陷撕裂並擴大氣體交換面積。",
          "exam": true
        },
        {
          "head": "其他正壓呼吸模式（老師明示不細考，完整補充）",
          "body": "- **CMV**（完全由呼吸器控制）；**SIMV**（同步間歇強迫式呼吸）；**PS**（壓力輔助，病人自主啟動吸氣）；**CPAP**（全程持續正壓）；**NAVA**（依橫膈電位神經訊號同步輔助）；**IPPV**（間歇正壓）；**HFOV**（高頻震盪通氣）。",
          "low_priority": true
        },
        {
          "head": "正壓呼吸器對循環的影響與併發症（PPT 有、老師跳過）",
          "body": "- **血流動力效應**：胸腔內壓力升高會**阻礙靜脈血回流（↓ venous return）**，進而導致心輸出量（CO）與血壓下降。\n- **常見併發症（Hazards）**：**VILI**（呼吸器引起肺損傷）、**VAP**（呼吸器相關肺炎）、心律不整（cardiac arrhythmias）。",
          "low_priority": true
        }
      ]
    },
    {
      "layout": "pathway_steps",
      "title": "呼吸器調整三大經典計算題（Question 2A / 2B / 3 手把手演練）",
      "subtitle": "考前務必親自按計算機算過這三題——理解兩個「constant（定值）」就能變化無窮！",
      "source_ref": "PPT p.43–46｜共筆 p.50–51, 55",
      "prose": "調整呼吸器掌握兩大法則：① 改變 **PaCO2** 用 `PaCO2 × VE = constant`（`VE = RR × VT`，VT 記得換算成 **公升 L**！）；② 改變 **PaO2** 用 `a/A ratio = PaO2 / PAO2 = constant`（或增加 FiO2 / PEEP）。",
      "steps": [
        {
          "step_label": "例題 2A",
          "title": "診斷 High PaCO2：Morphine 過量是否合併肺部氣體交換異常？",
          "detail": "62 歲男性施打大量嗎啡後嗜睡，室氣下 **PaO2 = 39、PaCO2 = 84 mmHg**。\n- 雙重異常確認：PaO2 < 60（Type 1）＋ PaCO2 > 45（Type 2）。\n- 計算 PAO2：`0.21 × (760 − 47) − 1.2 × 84 = 150 − 101 =` **49 mmHg**。\n- 計算 a/A ratio：`39 / 49 =` **0.80**（正常！）。\n- **結論**：肺泡交換膜完全沒壞，純粹是嗎啡抑制中樞造成的 **Pure central hypoventilation**！"
        },
        {
          "step_label": "例題 2B",
          "title": "調整 RR / VT 改變 PaCO2（116-31 原型考題！）",
          "detail": "承上題插管使用呼吸器：`VT = 750 mL (0.75 L)、RR = 8/min` 時測得 **PaCO2 = 50 mmHg**；欲將 PaCO2 降至 **40 mmHg**，新設定為何？\n- 計算定值：`PaCO2 × VE = 50 × (8 × 0.75) = 50 × 6 =` **300**。\n- 目標每分鐘換氣量：`VE = 300 / 40 =` **7.5 L/min**。\n- 若 VT 維持 0.75 L，新呼吸速率 `RR = 7.5 / 0.75 =` **10 次/min**。"
        },
        {
          "step_label": "例題 3",
          "title": "調整 FiO2 改變 PaO2（100% 純氧 → 降回目標值）",
          "detail": "62 歲術後男性吸 **FiO2 100%** 時：**PaO2 = 220、PaCO2 = 40、pH = 7.39**。若想將 PaO2 調整至 **100 mmHg**，需給多少 FiO2？\n- 第一步（純氧係數為 **1**！）：`PAO2 = 1 × (760 − 47) − 40 = 673 ≈` **670 mmHg**。\n- 第二步求 a/A 定值：`220 / 670 =` **0.33**。\n- 第三步反推目標 PAO2：`100 / 0.33 =` **303 mmHg**。\n- 第四步（非純氧係數恢復 **1.2**！）：`303 = FiO2 × 713 − 1.2 × 40` → `FiO2 = (303 + 48) / 713 =` **0.49 ≈ 50%**。"
        }
      ]
    },
    {
      "layout": "contrast_columns",
      "title": "脫離呼吸器（Weaning）指標與慢性呼吸衰竭長期處置",
      "subtitle": "急性穩定期評估三大預測指標；慢性低血氧記清長期氧氣治療（LTOT）兩條門檻",
      "source_ref": "PPT p.47–48｜共筆 p.52, 56",
      "columns": [
        {
          "title": "急性期：脫離呼吸器條件與預測指標（Weaning）",
          "bullets": [
            {
              "head": "啟動脫離三大前提",
              "body": "1. 造成呼吸衰竭的**根本原因已改善**。\n2. 氧合穩定：**P/F ≥ 150 mmHg**，或在 **FiO2 ≤ 40%、PEEP ≤ 5** 下維持 **SpO2 ≥ 90%**。\n3. **血液動力學穩定**（血壓、心跳平穩）。"
            },
            {
              "head": "{{prof:三大 Weaning Predictors（考古高頻）}}",
              "body": "- **RSBI（淺快呼吸指數）**：`RR / VT (單位 L) < 105`（數值越低代表呼吸越深越穩、越易成功脫離！）。\n- **PImax（最大吸氣壓）**：**≤ −30 cmH2O**（吸氣為負壓，越負代表吸氣肌越有力！）。\n- **Minute ventilation（每分鐘換氣量）**：**< 10 L/min**。",
              "exam": true
            }
          ]
        },
        {
          "title": "慢性呼吸衰竭長期支持（LTOT 與 NIV）",
          "bullets": [
            {
              "head": "慢性低血氧：長期氧氣治療（LTOT）兩大適應症",
              "body": "1. 靜止室氣下 **PaO2 < 55 mmHg** 或 **SaO2 < 88%**。\n2. **PaO2 55–59 mmHg** 或 **SaO2 < 90%**，**且合併**@@肺心症（cor pulmonale）或次發性紅血球增多症（Hct > 55%）@@。\n- 追蹤時程：**觀察 1–3 個月**確認穩定需求，之後**每 6 個月重新評估一次**。",
              "exam": true
            },
            {
              "head": "慢性高碳酸血症：階梯式通氣支持",
              "body": "優先使用**非侵入性正壓呼吸器（NIV / BiPAP）**協助夜間或居家排碳；若病況惡化無法維持，才升級為侵入性呼吸器（如氣切）。"
            }
          ]
        }
      ]
    },
    {
      "layout": "clinical_takeaways",
      "title": "考前終極檢核表與高頻記憶錨點：呼吸衰竭單元必背公式與判題法",
      "subtitle": "考場計算題零失分：常數、雙係數、雙鑑別樹與解離曲線一次檢核",
      "source_ref": "PPT p.49｜共筆 p.52–56",
      "take_homes": [
        {
          "head": "1. 三大必背環境常數",
          "body": "PB = 760、PH2O = 47（PB − PH2O = 713）、室氣 FiO2 = 0.21；定義 Type 1 **PaO2 < 60**、Type 2 **PaCO2 > 45**。",
          "exam": true
        },
        {
          "head": "2. 兩組萬用計算公式（留意 1 vs 1.2）",
          "body": "室氣預測 `PaO2 = 100.1 − 0.323×age`；`PAO2 = FiO2×713 − 1.2×PaCO2`（**純氧 FiO2 = 100% 時乘 1**）；`PaCO2×VE = const`（VT 換成 L）。",
          "exam": true
        },
        {
          "head": "3. 雙鑑別樹只差左下角",
          "body": "低血氧與高碳酸第一步都看 **a/A（>0.8 測 PImax 分中樞 vs 神經肌肉）**；a/A < 0.8 時，**低血氧看 PvO2、高碳酸看 VCO2**。",
          "exam": true
        },
        {
          "head": "4. DO2 與 Hb-O2 右移四因子",
          "body": "`DO2 = CI×13.4×Hb×SaO2`（**不含 SvO2**）；曲線右移利釋氧：**Temp↑、2,3-DPG↑、PaCO2↑、pH↓**。",
          "exam": true
        },
        {
          "head": "5. ARDS 2012 Berlin 與肺保護",
          "body": "1 週內、雙側浸潤、排除心衰、P/F 300/200/100（PEEP≥5）；治療鐵律：{{past:Low VT + High PEEP}}、俯臥通氣、保守輸液、ECMO。",
          "exam": true
        },
        {
          "head": "6. Weaning 與 LTOT 門檻",
          "body": "RSBI < 105、PImax ≤ −30、VE < 10；LTOT：PaO2 <55（SaO2<88%），或 55–59 合併肺心症／Hct >55%。",
          "exam": true
        }
      ],
      "mnemonic_title": "陽光耀單元秒殺口訣",
      "mnemonics": "- **大寫 A ＝ 肺泡（充氣變大）**；小寫 a ＝ 動脈\n- **曲線右移三升一降**：**T↑、D↑、C↑、pH↓**（發燒缺氧高碳酸 → 放氧救組織！）\n- **純氧係數 1，其他乘 1.2**；VT 算 VE 必換 **公升 L**\n- **Shunt 影響 O2 極大、CO2 極小**（>40% 才升 CO2）"
    }
  ],
  "quizzes": [
    {
      "year": "117-30、112-47",
      "stem": "A 60 year-old man suffering from conscious disturbance was sent to ER. His respiratory rate (RR) was rapid and his breath sound was wheeze on auscultation. The arterial blood gas analysis revealed PaO2 50 (mmHg), and PaCO2 60 (mmHg). Which diagnosis is most likely matched to his symptoms and signs?",
      "options": [
        {
          "label": "(A)",
          "text": "Acute respiratory distress syndrome",
          "correct": false,
          "explain": "ARDS 聽診多為雙側爆裂音（rales/crackles），早期 PaCO2 多正常或偏低，非 wheeze 與高碳酸血症。"
        },
        {
          "label": "(B)",
          "text": "Interstitial lung disease",
          "correct": false,
          "explain": "ILD 典型聽診為吸氣末細爆裂音（velcro rales），血氣常見低 PaO2 合併低 PaCO2（過度換氣）。"
        },
        {
          "label": "(C)",
          "text": "Drug induced hypoventilation syndrome",
          "correct": false,
          "explain": "藥物抑制換氣應為呼吸速率「變慢（slow）」且雙肺聽診清晰（clear），不會有快呼吸與 wheeze。"
        },
        {
          "label": "(D)",
          "text": "Chronic obstructive pulmonary disease (COPD)",
          "correct": true,
          "explain": "正確答案。呼吸急促＋喘鳴（wheeze）＋低血氧（PaO2 50）＋高碳酸血症（PaCO2 60，氣體滯留）為典型 COPD 急性惡化。"
        }
      ],
      "takeaway": "急促＋Wheeze＋低 PaO2＋高 PaCO2＝COPD。"
    },
    {
      "year": "117-31",
      "stem": "Which one about the treatment of acute respiratory distress syndrome (ARDS) is not suitable?",
      "options": [
        {
          "label": "(A)",
          "text": "High tidal volume and low PEEP",
          "correct": true,
          "explain": "錯誤治療（本題正解）。ARDS 核心肺保護策略恰好相反，應採 Low tidal volume（4–6 mL/kg 防過度擴張傷肺）＋ High PEEP（維持肺泡打開防塌陷）。"
        },
        {
          "label": "(B)",
          "text": "ECMO",
          "correct": false,
          "explain": "難治性重度 ARDS 可使用葉克膜（ECMO）支持。"
        },
        {
          "label": "(C)",
          "text": "Prone position ventilation",
          "correct": false,
          "explain": "俯臥通氣能減輕心臟與腹部壓迫並改善氧合與存活率，屬實證支持策略。"
        },
        {
          "label": "(D)",
          "text": "Conservative fluid strategy",
          "correct": false,
          "explain": "保守限水策略有助減少肺水腫，屬實證支持策略。"
        }
      ],
      "takeaway": "ARDS 肺保護通氣＝Low tidal volume ＋ High PEEP。"
    },
    {
      "year": "117-32、115-37、113-46",
      "stem": "Which condition will not cause the hemoglobin-oxygen dissociation curve shifting to the right?",
      "options": [
        {
          "label": "(A)",
          "text": "Decreased 2,3-DPG value",
          "correct": true,
          "explain": "正確答案。2,3-DPG 降低會使曲線「左移」（提高親和力、減少放氧）；右移需要的是 2,3-DPG「上升」。"
        },
        {
          "label": "(B)",
          "text": "Increased PaCO2 value",
          "correct": false,
          "explain": "PaCO2 上升會使曲線右移。"
        },
        {
          "label": "(C)",
          "text": "Fall in pH value",
          "correct": false,
          "explain": "pH 下降（酸血症）會使曲線右移。"
        },
        {
          "label": "(D)",
          "text": "Elevated temperature",
          "correct": false,
          "explain": "體溫上升會使曲線右移。"
        }
      ],
      "takeaway": "右移＝Temp↑、2,3-DPG↑、PaCO2↑、pH↓（三升一降）。"
    },
    {
      "year": "116-29",
      "stem": "A 60 year-old man suffering from dyspnea was sent to ER. His respiratory rate (RR) was 28 and his breath sound was velcro rale over bil lower lung area on auscultation. The arterial blood gas analysis revealed PaO2 64 mmHg, and PaCO2 33 mmHg on room air. Which diagnosis is most likely matched to his symptoms and signs?",
      "options": [
        {
          "label": "(A)",
          "text": "Acute respiratory distress syndrome",
          "correct": false,
          "explain": "室氣下 P/F ratio = 64 / 0.21 ≈ 305 > 300，不符合 ARDS 標準（≤ 300）。"
        },
        {
          "label": "(B)",
          "text": "Interstitial lung disease",
          "correct": true,
          "explain": "正確答案。計算 a/A ratio = 64 / [0.21 × 713 − 1.2 × 33] = 64 / 110 ≈ 0.58（< 0.8，排除中樞換氣不足），聽診為雙下肺 velcro rales（排除 COPD wheeze），且 P/F ratio ≈ 305 > 300（排除 ARDS），符合 ILD。"
        },
        {
          "label": "(C)",
          "text": "Drug induced hypoventilation syndrome",
          "correct": false,
          "explain": "a/A < 0.8 且呼吸急促、聽診異常，非中樞藥物抑制。"
        },
        {
          "label": "(D)",
          "text": "COPD",
          "correct": false,
          "explain": "COPD 為 wheeze 且多合併 CO2 滯留，非 velcro rales 與低 PaCO2。"
        }
      ],
      "takeaway": "雙下肺 Velcro rales＋a/A < 0.8＋P/F > 300＝Interstitial lung disease（ILD）。"
    },
    {
      "year": "116-30",
      "stem": "Which parameter will not affect the oxygen delivery (DO2)?",
      "options": [
        {
          "label": "(A)",
          "text": "Hemoglobin",
          "correct": false,
          "explain": "公式 DO2 = CI × 13.4 × Hb × SaO2，直接受 Hb 影響。"
        },
        {
          "label": "(B)",
          "text": "Cardiac output",
          "correct": false,
          "explain": "CI = CO / BSA，直接影響 DO2。"
        },
        {
          "label": "(C)",
          "text": "Venous oxygen saturation (SvO2)",
          "correct": true,
          "explain": "正確答案。SvO2 用於計算氧氣消耗量（VO2），不影響動脈血氧輸送量（DO2）。"
        },
        {
          "label": "(D)",
          "text": "Arterial oxygen saturation (SaO2)",
          "correct": false,
          "explain": "直接影響 DO2。"
        }
      ],
      "takeaway": "DO2 = CI × 13.4 × Hb × SaO2（與 SvO2、DLCO 無關）。"
    },
    {
      "year": "116-31",
      "stem": "A 40 year-old-female patient was admitted to ICU under the diagnosis of acute respiratory failure. After the mechanical ventilation treatment with setting as RR 12/min, tidal volume (VT) 500 mL, her arterial blood gas analysis showed PaCO2 60 mmHg. If you want to correct her PaCO2 value to 40 mmHg, which ventilator setting will be more accurate?",
      "options": [
        {
          "label": "(A)",
          "text": "RR 12/min, VT 550 mL",
          "correct": false,
          "explain": "VE = 12 × 0.55 = 6.6 L/min（遠低於所需 9.0 L/min）。"
        },
        {
          "label": "(B)",
          "text": "RR 15/min, VT 600 mL",
          "correct": true,
          "explain": "正確答案。定值 PaCO2 × RR × VT = 60 × 12 × 0.5 = 360；目標 PaCO2 40 → 所需 VE = 360 / 40 = 9.0 L/min。15 × 0.6 = 9.0 L/min，完全符合。"
        },
        {
          "label": "(C)",
          "text": "RR 16/min, VT 500 mL",
          "correct": false,
          "explain": "VE = 16 × 0.5 = 8.0 L/min（不足 9.0 L/min）。"
        },
        {
          "label": "(D)",
          "text": "RR 18/min, VT 600 mL",
          "correct": false,
          "explain": "VE = 18 × 0.6 = 10.8 L/min（過度換氣）。"
        }
      ],
      "takeaway": "PaCO2 × RR × VT = 定值：60 × 12 × 0.5 = 40 × 15 × 0.6 = 360。"
    },
    {
      "year": "115-34、113-44",
      "stem": "A 60 year-old man suffering from conscious disturbance was sent to ER. His respiratory rate (RR) was slow and his breath sound was clear on auscultation. The arterial blood gas analysis revealed PaO2 55 mmHg, and PaCO2 70 mmHg. Which diagnosis is most likely matched to his symptoms and signs?",
      "options": [
        {
          "label": "(A)",
          "text": "Acute respiratory distress syndrome",
          "correct": false,
          "explain": "ARDS 呼吸急促且雙側囉音。"
        },
        {
          "label": "(B)",
          "text": "Interstitial lung disease",
          "correct": false,
          "explain": "ILD 為 velcro rales 與快呼吸。"
        },
        {
          "label": "(C)",
          "text": "Drug induced hypoventilation syndrome",
          "correct": true,
          "explain": "正確答案。呼吸變慢（slow RR）＋聽診清晰（clear）＋嚴重高碳酸血症合併低血氧，算得室氣 PAO2 = 150 − 1.2 × 70 = 66，a/A = 55 / 66 ≈ 0.83（正常！），屬純粹換氣不足。"
        },
        {
          "label": "(D)",
          "text": "Chronic obstructive pulmonary disease (COPD)",
          "correct": false,
          "explain": "COPD 多伴隨喘鳴與快呼吸。"
        },
        {
          "label": "(E)",
          "text": "Heart failure with acute pulmonary edema",
          "correct": false,
          "explain": "急性肺水腫會喘且聽診有雙側濕囉音。"
        }
      ],
      "takeaway": "慢呼吸＋聽診 Clear＋a/A 正常＋高 PaCO2＝藥物抑制中樞換氣不足。"
    },
    {
      "year": "115-35",
      "stem": "A 60 year-old-male patient was admitted to ICU under the diagnosis of acute respiratory failure. After the mechanical ventilation treatment with setting as RR 12/min, tidal volume (VT) 400 mL, his arterial blood gas analysis showed PaCO2 70 mmHg. If you want to correct his PaCO2 value to 40 mmHg, which ventilator setting will be more accurate?",
      "options": [
        {
          "label": "(A)",
          "text": "RR 12/min, VT 500 mL",
          "correct": false,
          "explain": "VE = 6.0 L/min。"
        },
        {
          "label": "(B)",
          "text": "RR 12/min, VT 660 mL",
          "correct": false,
          "explain": "VE = 7.92 L/min。"
        },
        {
          "label": "(C)",
          "text": "RR 15/min, VT 500 mL",
          "correct": false,
          "explain": "VE = 7.5 L/min。"
        },
        {
          "label": "(D)",
          "text": "RR 15/min, VT 560 mL",
          "correct": true,
          "explain": "正確答案。定值 = 70 × 12 × 0.4 = 336；目標 VE = 336 / 40 = 8.4 L/min。15 × 0.56 = 8.4 L/min，分毫不差！"
        }
      ],
      "takeaway": "70 × 12 × 0.4 = 336；336 / 40 = 8.4 L/min → 15 × 0.56。"
    },
    {
      "year": "115-36",
      "stem": "Which one about the diagnostic criteria of severe acute respiratory distress syndrome (ARDS) is wrong?",
      "options": [
        {
          "label": "(A)",
          "text": "Acute onset within 2 weeks of a known clinical insult",
          "correct": true,
          "explain": "錯誤敘述（本題正解）。Berlin 定義規定為臨床事件後「1 週內（within 1 week）」急性起病，而非 2 週。"
        },
        {
          "label": "(B)",
          "text": "CXR shows bilateral infiltrates",
          "correct": false,
          "explain": "正確條件。"
        },
        {
          "label": "(C)",
          "text": "PaO2/FiO2 ≤ 100 mmHg",
          "correct": false,
          "explain": "重度 ARDS 定義為 PaO2/FiO2 ≤ 100 mmHg（PEEP ≥ 5）。"
        },
        {
          "label": "(D)",
          "text": "Exclude hydrostatic edema",
          "correct": false,
          "explain": "必須排除心因性或體液過負荷造成之靜水壓肺水腫。"
        }
      ],
      "takeaway": "ARDS 時間條件是「1 週內」，不是 2 週。"
    },
    {
      "year": "114-18、112-48",
      "stem": "A 30 year-old-female patient was admitted to ICU under the diagnosis of acute respiratory failure. After the mechanical ventilation treatment with setting as RR 10/min, tidal volume (VT) 500 mL, her arterial blood gas analysis showed PaCO2 60 mmHg. If you want to correct her PaCO2 value to 40 mmHg, which ventilator setting will be more accurate?",
      "options": [
        {
          "label": "(A)",
          "text": "RR 10/min, VT 500 mL",
          "correct": false,
          "explain": "VE = 5.0 L/min。"
        },
        {
          "label": "(B)",
          "text": "RR 10/min, VT 600 mL",
          "correct": false,
          "explain": "VE = 6.0 L/min。"
        },
        {
          "label": "(C)",
          "text": "RR 15/min, VT 500 mL",
          "correct": true,
          "explain": "正確答案。定值 = 60 × 10 × 0.5 = 300；目標 VE = 300 / 40 = 7.5 L/min。15 × 0.5 = 7.5 L/min。"
        },
        {
          "label": "(D)",
          "text": "RR 15/min, VT 600 mL",
          "correct": false,
          "explain": "VE = 9.0 L/min（過大）。"
        }
      ],
      "takeaway": "60 × 10 × 0.5 = 300；300 / 40 = 7.5 → RR 15, VT 500 mL。"
    },
    {
      "year": "114-19、113-45",
      "stem": "Which one about the treatment of acute respiratory distress syndrome (ARDS) is not suitable by recent evidence-based medicine?",
      "options": [
        {
          "label": "(A)",
          "text": "Low tidal volume and high PEEP",
          "correct": false,
          "explain": "實證最明確之肺保護通氣策略。"
        },
        {
          "label": "(B)",
          "text": "High frequency oscillatory ventilation",
          "correct": true,
          "explain": "正確答案。大型試驗（OSCAR、OSCILLATE）證實 HFOV 無法降低 ARDS 死亡率且可能增加副作用，不建議常規使用。"
        },
        {
          "label": "(C)",
          "text": "Prone position ventilation",
          "correct": false,
          "explain": "實證支持用於重度 ARDS 改善預後。"
        },
        {
          "label": "(D)",
          "text": "Conservative fluid strategy",
          "correct": false,
          "explain": "實證支持減少肺水腫與呼吸器天數。"
        }
      ],
      "takeaway": "HFOV 在成人 ARDS 已無實證效益，不建議常規使用。"
    },
    {
      "year": "114-20、112-50",
      "stem": "Which one is the correct diagnosis about the patient as hypoxemia with normal a/A PO2 and low PImax?",
      "options": [
        {
          "label": "(A)",
          "text": "Ventilation-perfusion mismatch",
          "correct": false,
          "explain": "V/Q mismatch 的 a/A ratio 應異常（< 0.8）。"
        },
        {
          "label": "(B)",
          "text": "Hypermetabolism",
          "correct": false,
          "explain": "屬 a/A 異常時 PvO2 降低或 VCO2 升高的鑑別。"
        },
        {
          "label": "(C)",
          "text": "Neuromuscular disorder",
          "correct": true,
          "explain": "正確答案。a/A PO2 正常排除肺部氣體交換異常（屬換氣不足）；PImax 偏低表示吸氣肌無力，指向神經肌肉疾病（如重症肌無力、GBS）。"
        },
        {
          "label": "(D)",
          "text": "Central hypoventilation",
          "correct": false,
          "explain": "中樞性換氣不足的 PImax 應為正常。"
        }
      ],
      "takeaway": "a/A 正常＋PImax 低＝神經肌肉疾病；a/A 正常＋PImax 正常＝中樞換氣不足。"
    },
    {
      "year": "113-47",
      "stem": "Which one is the correct diagnosis about the patient as hypercapnia with abnormal a/A PO2 and high VCO2 (CO2 Elimination)?",
      "options": [
        {
          "label": "(A)",
          "text": "Ventilation-perfusion mismatch",
          "correct": false,
          "explain": "單純 V/Q mismatch 的 VCO2 應維持正常。"
        },
        {
          "label": "(B)",
          "text": "Hypermetabolism",
          "correct": true,
          "explain": "正確答案。高碳酸血症且 a/A 異常（< 0.8）時改看 VCO2：VCO2 過高提示體內 CO2 生成過多，常見於高代謝狀態（hypermetabolism）、發燒或過度餵食。"
        },
        {
          "label": "(C)",
          "text": "Neuromuscular disorder",
          "correct": false,
          "explain": "a/A 應為正常。"
        },
        {
          "label": "(D)",
          "text": "Central hypoventilation",
          "correct": false,
          "explain": "a/A 應為正常。"
        }
      ],
      "takeaway": "高碳酸＋a/A 異常＋VCO2 高＝Hypermetabolism（高代謝／過度餵食／酸中毒）。"
    },
    {
      "year": "112-49",
      "stem": "Which parameter is unsuitable for patients to start the weaning of mechanical ventilator?",
      "options": [
        {
          "label": "(A)",
          "text": "FiO2 ≤ 40%, PEEP ≤ 5 and SpO2 ≥ 90%",
          "correct": false,
          "explain": "符合脫離前氧合標準。"
        },
        {
          "label": "(B)",
          "text": "Rapid shallow breath index (RSBI) 85",
          "correct": false,
          "explain": "85 < 105，符合脫離標準。"
        },
        {
          "label": "(C)",
          "text": "Maximal inspiratory pressure −30 cmH2O",
          "correct": false,
          "explain": "符合 PImax ≤ −30 cmH2O 標準。"
        },
        {
          "label": "(D)",
          "text": "Minute ventilation 12 L/min",
          "correct": true,
          "explain": "正確答案。脫離指標要求 VE < 10 L/min，12 L/min 代表呼吸需求過高，不適合開始脫機。"
        }
      ],
      "takeaway": "脫離三指標：RSBI < 105、PImax ≤ −30、VE < 10 L/min。"
    },
    {
      "year": "歷屆（未標年份）Q15",
      "stem": "Which parameter will not cause hypercapnia?",
      "options": [
        {
          "label": "(A)",
          "text": "Hypoventilation",
          "correct": false,
          "explain": "會導致 PaCO2 上升。"
        },
        {
          "label": "(B)",
          "text": "V/Q mismatch",
          "correct": false,
          "explain": "嚴重死腔通氣增加會導致 CO2 滯留。"
        },
        {
          "label": "(C)",
          "text": "Anemia",
          "correct": true,
          "explain": "正確答案。貧血僅減少血紅素攜氧量（DO2），不影響 CO2 的清除與血中 PaCO2。"
        },
        {
          "label": "(D)",
          "text": "Neuromuscular disorder",
          "correct": false,
          "explain": "呼吸肌無力引起換氣不足而導致高碳酸血症。"
        }
      ],
      "takeaway": "貧血（Anemia）不會引起高碳酸血症。"
    },
    {
      "year": "歷屆（未標年份）Q16",
      "stem": "Which strategy about the treatment of acute respiratory distress syndrome (ARDS) has more evidence to support its benefit?",
      "options": [
        {
          "label": "(A)",
          "text": "Low tidal volume and high PEEP",
          "correct": true,
          "explain": "正確答案。肺保護性通氣（Low VT + High PEEP）是 ARDS 最具實證且顯著降低死亡率的核心策略。"
        },
        {
          "label": "(B)",
          "text": "Corticosteroid therapy",
          "correct": false,
          "explain": "證據力不及肺保護通氣。"
        },
        {
          "label": "(C)",
          "text": "Nitric oxide inhalation",
          "correct": false,
          "explain": "未能證實降低 ARDS 死亡率。"
        },
        {
          "label": "(D)",
          "text": "High frequency ventilation",
          "correct": false,
          "explain": "HFOV 實證不支持降低死亡率。"
        }
      ],
      "takeaway": "ARDS 最強實證治療＝Low tidal volume ＋ High PEEP。"
    },
    {
      "year": "歷屆（未標年份）Q17",
      "stem": "Which one about the definition of acute respiratory distress syndrome (ARDS) is wrong?",
      "options": [
        {
          "label": "(A)",
          "text": "Within 1 week of a known clinical insult",
          "correct": false,
          "explain": "符合 Berlin 定義。"
        },
        {
          "label": "(B)",
          "text": "Bilateral opacities",
          "correct": false,
          "explain": "符合 Berlin 定義。"
        },
        {
          "label": "(C)",
          "text": "10 mmHg < PaCO2 ≤ 200 mmHg with PEEP ≥ 5 cmH2O is severe ARDS",
          "correct": true,
          "explain": "錯誤敘述（本題正解）。ARDS 分級標準是 PaO2/FiO2（P/F ratio），不是 PaCO2；且重度 ARDS 為 P/F ≤ 100 mmHg。"
        },
        {
          "label": "(D)",
          "text": "Respiratory failure not fully explained by cardiac failure or fluid overload",
          "correct": false,
          "explain": "符合 Berlin 定義。"
        }
      ],
      "takeaway": "ARDS 分級看 P/F ratio（PaO2/FiO2），絕非 PaCO2！"
    },
    {
      "year": "歷屆（未標年份）Q18",
      "stem": "Which parameter will not affect oxygen delivery (DO2)?",
      "options": [
        {
          "label": "(A)",
          "text": "Hemoglobin",
          "correct": false,
          "explain": "影響 DO2。"
        },
        {
          "label": "(B)",
          "text": "Cardiac output",
          "correct": false,
          "explain": "影響 DO2。"
        },
        {
          "label": "(C)",
          "text": "Arterial oxygen saturation (SaO2)",
          "correct": false,
          "explain": "影響 DO2。"
        },
        {
          "label": "(D)",
          "text": "Diffusion capacity",
          "correct": true,
          "explain": "正確答案。DO2 公式為 CI × 13.4 × Hb × SaO2，不含擴散能力（DLCO）。"
        }
      ],
      "takeaway": "DO2 公式只有三變數：CI（CO/BSA）、Hb、SaO2。"
    },
    {
      "year": "歷屆（未標年份）Q19",
      "stem": "Which parameter is less likely to predict successful weaning from mechanical ventilation?",
      "options": [
        {
          "label": "(A)",
          "text": "RSBI < 105",
          "correct": false,
          "explain": "有利脫機之正確指標。"
        },
        {
          "label": "(B)",
          "text": "Minute ventilation > 10 L/min",
          "correct": true,
          "explain": "正確答案。VE > 10 L/min 代表通氣負荷過大，預測脫機容易失敗（應 < 10 L/min）。"
        },
        {
          "label": "(C)",
          "text": "PImax < −30 cmH2O",
          "correct": false,
          "explain": "代表吸氣肌力足夠，有利脫機。"
        },
        {
          "label": "(D)",
          "text": "PaO2/FiO2 ≥ 150 mmHg",
          "correct": false,
          "explain": "代表氧合足夠，有利脫機。"
        }
      ],
      "takeaway": "VE 必須 < 10 L/min；超過 10 代表呼吸功過高，脫機易失敗。"
    },
    {
      "year": "歷屆（未標年份）Q20",
      "stem": "Which one is the correct diagnosis about the patient as hypercapnia with normal a/A PO2 and normal PImax?",
      "options": [
        {
          "label": "(A)",
          "text": "Ventilation-perfusion mismatch",
          "correct": false,
          "explain": "a/A 應異常。"
        },
        {
          "label": "(B)",
          "text": "Hypermetabolism",
          "correct": false,
          "explain": "a/A 異常且 VCO2 升高。"
        },
        {
          "label": "(C)",
          "text": "Neuromuscular disorder",
          "correct": false,
          "explain": "PImax 應偏低。"
        },
        {
          "label": "(D)",
          "text": "Central hypoventilation",
          "correct": true,
          "explain": "正確答案。a/A 正常（排除肺實質交換異常）＋ PImax 正常（排除呼吸肌無力），指向呼吸中樞驅動不足。"
        }
      ],
      "takeaway": "高碳酸＋a/A 正常＋PImax 正常＝Central hypoventilation。"
    },
    {
      "year": "歷屆（未標年份）Q21",
      "stem": "A 40 year-old woman suffering from conscious disturbance was sent to ER. Her respiratory rate (RR) was rapid and her breath sound was bilateral rale on auscultation. Under oxygen mask with FiO2 50%, her arterial blood gas analysis revealed PaO2 50 mmHg, and PaCO2 35 mmHg. Which diagnosis is most likely matched to her symptoms and signs?",
      "options": [
        {
          "label": "(A)",
          "text": "Acute respiratory distress syndrome",
          "correct": true,
          "explain": "正確答案。雙側囉音＋快呼吸＋PaCO2 正常偏低，且 P/F ratio = 50 / 0.5 = 100 mmHg（重度低血氧），符合 ARDS 表現。"
        },
        {
          "label": "(B)",
          "text": "Neuromuscular disease",
          "correct": false,
          "explain": "通常合併高 PaCO2 與正常 a/A ratio。"
        },
        {
          "label": "(C)",
          "text": "Drug induced hypoventilation syndrome",
          "correct": false,
          "explain": "應為慢呼吸、聽診清晰與高 PaCO2。"
        },
        {
          "label": "(D)",
          "text": "Chronic obstructive pulmonary disease (COPD)",
          "correct": false,
          "explain": "COPD 聽診為 wheeze 且常合併高 PaCO2。"
        }
      ],
      "takeaway": "雙側 rales＋PaO2 50 / FiO2 0.5（P/F = 100）＝重度 ARDS。"
    },
    {
      "year": "歷屆（未標年份）Q22",
      "stem": "Which parameter is unsuitable for patients to start the weaning of mechanical ventilator?",
      "options": [
        {
          "label": "(A)",
          "text": "FiO2 ≤ 40%, PEEP ≤ 5 and SpO2 ≥ 90%",
          "correct": false,
          "explain": "符合標準。"
        },
        {
          "label": "(B)",
          "text": "Rapid shallow breath index (RSBI) > 105",
          "correct": true,
          "explain": "正確答案。RSBI = f / VT > 105 代表淺快呼吸、呼吸肌易疲勞，不適合開始脫機。"
        },
        {
          "label": "(C)",
          "text": "Maximal inspiratory pressure −30 cmH2O",
          "correct": false,
          "explain": "符合標準。"
        },
        {
          "label": "(D)",
          "text": "Minute ventilation 8 L/min",
          "correct": false,
          "explain": "8 < 10 L/min，符合標準。"
        }
      ],
      "takeaway": "RSBI 必須 < 105 才適合脫離呼吸器。"
    },
    {
      "year": "歷屆（未標年份）Q23",
      "stem": "Which condition will cause the hemoglobin-oxygen dissociation curve shifting to the left?",
      "options": [
        {
          "label": "(A)",
          "text": "Decreased 2,3-DPG value",
          "correct": true,
          "explain": "正確答案。2,3-DPG 下降、低溫、PaCO2 下降與 pH 上升皆會使曲線左移（血紅素抓緊氧氣、減少釋放）。"
        },
        {
          "label": "(B)",
          "text": "Increased PaCO2 value",
          "correct": false,
          "explain": "使曲線右移。"
        },
        {
          "label": "(C)",
          "text": "Fall in pH value",
          "correct": false,
          "explain": "使曲線右移。"
        },
        {
          "label": "(D)",
          "text": "Elevated temperature",
          "correct": false,
          "explain": "使曲線右移。"
        }
      ],
      "takeaway": "左移＝低溫、低 2,3-DPG、低 PaCO2、高 pH。"
    }
  ]
};
