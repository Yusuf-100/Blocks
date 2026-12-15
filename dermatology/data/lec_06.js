window.DERM_LECTURES["06"] = {
  meta: {
    id: "06",
    code: "20261204-1",
    title: "常見內科疾病之皮膚表現 Systemic Diseases",
    short_title: "心肺肝腎代謝、自體免疫結締組織與副腫瘤症候群",
    teacher: "何翊芯",
    category: 1,
    cat_label: "類別一｜最不考古",
    difficulty: 3,
    recommended_years: "117 為主（116 以前為舊老師命題，考點完全不同）",
    exam_trend: "2026 年改版 AI 投影片聚焦六大系統視覺線索，橘色標記為最核心考點；著重臨床影像判讀與鑑別（如 Gottron vs ACLE、Livedo 雙型態、Calciphylaxis 急症、副腫瘤配對）。"
  },
  sections: [
    {
      layout: "editorial_lead",
      title: "課程導論：從皮膚讀懂全身內科疾病",
      subtitle: "A Visual Guide to Internal Medicine: Reading the Clues on the Skin",
      source_ref: "PPT p.1–3｜共筆 p.1–2",
      paragraphs: [
        "皮膚是人體最大的器官，也是內科疾病最容易在床邊直接觀察到的「視窗」。本堂課由台北榮總皮膚部何翊芯醫師授課，以「視覺化線索（visual clues）」為核心，串聯心肺血管、肝膽、腎臟、代謝內分泌、自體免疫結締組織疾病，以及隱藏在皮膚警訊背後的內臟惡性腫瘤（副腫瘤症候群）。",
        "即使完全沒有皮膚科基礎，只要掌握「@@病灶長相（型態）＋好發解剖位置＋系統性關聯@@」三軸判讀法，就能快速將皮膚表現轉化為具體的內科檢查行動（例如看到下肢遠端非癒合潰瘍先測脈搏與 ABI、看到成人新發皮肌炎立即安排鼻咽癌或卵巢癌等癌症篩檢）。"
      ],
      bullets: [
        { head: "六大系統架構", body: "01 心血管與肺部（發紺、Livedo、PAOD、靜脈與淋巴水腫、指甲）→ 02 肝膽（血管病灶、黃疸、搔癢）→ 03 腎臟（尿毒搔癢、鈣化性小動脈病、類紫質症、穿通性皮膚病）→ 04 代謝內分泌（糖尿病九大表徵、甲狀腺亢進）→ 05 自體免疫 CTD（紅斑性狼瘡、皮肌炎、硬皮症）→ 06 副腫瘤症候群。" },
        { head: "本講義強化標註", body: "黃色螢光為 ==2026 PPT 橘色字核心考點與近年命題熱區==；紅色字體為 !!臨床急症與考題常見陷阱!!；海軍藍為 @@核心病理機轉與特徵徵象@@；綠色字體為 ++首選處置與診斷金標準++。" }
      ],
      exam_focus: "何翊芯醫師自 117 級接手本堂課，明確指出「==PPT 上標示橘色文字處（共筆粗體＋灰底）為考試核心重點==」，考題多測驗圖片辨識、兩個相似表現的關鍵鑑別（例如 ACLE 避開關節 vs Gottron 位於關節；Livedo reticularis vs racemosa；靜脈潰瘍在內踝 vs 動脈潰瘍在外側或腳趾），以及急症與腫瘤配對。",
      skip_scope: "!!116 級以前（107–116）的舊老師考古題考點差異極大!!（舊題大量偏重 Porphyria Cutanea Tarda 與 Xanthoma 細節），老師與共筆皆建議優先精讀 2026 新版 PPT 與 117 級新題；本講義仍於相關章節與題庫完整保留 PCT、Terry's nails、Lindsay's nails、NSF 等跨考題知識並明確標註供參。",
      study_route: "建議先建立 Topic 01–04 器官系統的「位置與型態直覺」，接著利用 Topic 05 比較表徹底分清 SLE、DM 與 SSc 的手部與臉部特徵，最後背熟 Topic 06 副腫瘤「皮膚徵象 ↔ 對應癌症」總表，即可在類別一拿穩高分。"
    },
    {
      layout: "contrast_columns",
      title: "Topic 01A｜發紺 Cyanosis：中樞型 vs 末梢型鑑別",
      subtitle: "決定發紺的是「去氧血紅素的絕對量」，而非單純血氧飽和度百分比",
      source_ref: "PPT p.4–5｜共筆 p.3, p.19",
      columns: [
        {
          title: "中樞型發紺 Central Cyanosis",
          prose: "核心問題在於@@動脈血氧飽和度（SaO2）實質下降@@，導致流經全身的血液都缺乏氧氣。",
          bullets: [
            { head: "好發部位", body: "==溫暖部位明顯呈藍紫色==，如@@舌頭、口腔黏膜、眼結膜@@（因這些部位血流豐富且不受末梢血管收縮影響）。", exam: true },
            { head: "常見病因", body: "心肺疾病（右向左分流先天性心臟病、重度肺病）、中樞神經疾病導致低通氣、阻塞性睡眠呼吸中止症（OSA）、==異常血紅素（Methemoglobinemia 正鐵血紅素血症、Sulfhemoglobinemia 硫代血紅素血症）==、紅血球增多症（Polycythemia）、低體溫。" },
            { head: "零基礎機轉提醒", body: "發紺需要微血管中去氧血紅素絕對濃度 > 5 g/dL 才會顯色；因此@@嚴重貧血者即使缺氧也不易發紺@@，而紅血球增多症患者極易出現發紺。" }
          ]
        },
        {
          title: "末梢型發紺 Peripheral Cyanosis",
          prose: "動脈血氧飽和度（SaO2）其實正常，但@@末梢組織血流灌流差（poor perfusion）@@，血液停留時間過長而被組織抽走過多氧氣。",
          bullets: [
            { head: "臨床特徵", body: "==四肢冰冷==，藍紫色主要出現於末梢低溫處（==鼻尖、耳垂、指尖、手掌腳掌==），舌頭與口腔黏膜維持正常粉紅色。", exam: true },
            { head: "常見合併表現", body: "常合併 ==livedo reticularis（網狀青斑）或 mottling（皮膚斑駁）==，代表低心輸出量或末梢血管收縮。", exam: true },
            { head: "嚴重併發症", body: "若末梢缺血持續惡化，可能進展為==指端壞疽（digital gangrene）==。" }
          ]
        }
      ],
      footer: {
        kind: "exam",
        title: "床邊 3 秒區分口訣：看舌頭！",
        body: "遇到發紺病人，第一眼先請病人伸出舌頭並檢查口腔黏膜：@@舌頭發紫為中樞型發紺，舌頭紅潤但四肢冰冷發紫為末梢型發紺@@。另外，異常血紅素血症（如 Methemoglobinemia）屬於中樞型機轉且給氧不易改善。"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 01B｜中樞型與末梢型發紺臨床影像對照",
      subtitle: "觀察溫暖黏膜（舌部）與冰冷肢端網狀斑駁的差異",
      source_ref: "PPT p.5",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_1.jpg",
          caption: "==中樞型發紺（Central cyanosis）==：舌頭與嘴唇呈現均勻暗紫藍色，代表動脈血氧飽和度下降或異常血紅素血症。"
        },
        {
          image: "lec_06_fig_2.jpg",
          caption: "==末梢型發紺（Peripheral cyanosis）==：下肢與足部冰冷且合併明顯 @@livedo 與斑駁（mottling）@@，反映低心輸出量或末梢灌流不足。"
        }
      ],
      panel_title: "影像判讀重點",
      prose: "投影片特別並列舌部發紺與足部網狀斑駁，考題若給予唇舌皆發紫之照片，應優先聯想心肺右向左分流、重度肺病或正鐵血紅素血症；若僅為四肢冰冷紫斑駁而舌部正常，則指向休克、心衰竭低輸出或血管收縮。",
      bullets: [
        { head: "為何發紺與血紅素總量有關", body: "去氧血紅素絕對量達到約 5 g/dL 才能在皮膚透出藍紫色，這也是為何 2026 PPT 開宗明義強調「==↑ desaturated hemoglobin（絕對量增加）==」。" }
      ]
    },
    {
      layout: "narrative_figure",
      title: "Topic 01C｜動脈阻塞疾病：PAOD 與粥狀斑塊栓塞（Blue Toe Syndrome）",
      subtitle: "下肢遠端非癒合潰瘍必測脈搏與 ABI；血管攝影後出現藍趾切忌忽略膽固醇結晶",
      source_ref: "PPT p.6–7｜共筆 p.3–4, p.19",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_3.jpg",
          caption: "==PAOD 抬高蒼白（Elevation pallor）==：嚴重缺血肢體抬高後，微血管內血液因重力排空而呈現蒼白，足背可見缺血性潰瘍。"
        },
        {
          image: "lec_06_fig_4.jpg",
          caption: "==PAOD 下垂潮紅（Dependent rubor）==：同一患肢自然垂下後，因長期缺氧使微血管失去張力並代償性擴張，血液迅速灌注呈現暗紅色。"
        },
        {
          image: "lec_06_fig_5.jpg",
          caption: "==藍趾症候群（Blue toe syndrome）==：近端動脈粥狀斑塊碎片脫落塞住趾端微動脈，導致雙足趾頭紫藍缺血與壞死，特徵是病人常「還摸得到足背脈搏」。"
        },
        {
          image: "lec_06_fig_6.jpg",
          caption: "==病理診斷金標準（Cholesterol clefts）==：皮膚、腎臟或肌肉切片可見血管腔內被粉紅色纖維物質包圍的@@針狀／裂縫狀透明空隙@@，即膽固醇結晶溶解後留下的痕跡。"
        }
      ],
      prose: "下肢動脈缺血疾病分為「慢性狹窄（PAOD）」與「急性微栓塞（Cholesterol embolism）」，兩者在臨床表現、理學檢查與診斷工具上有明確分工：",
      bullets: [
        { head: "周邊動脈阻塞疾病（PAOD）", body: "主因動脈粥狀硬化。症狀由早期==間歇性跛行（intermittent claudication）==進展為晚期==休息痛（rest pain，夜間常痛醒，垂下床沿可稍緩解）==。皮膚因慢性缺氧出現@@萎縮、光亮、毛髮脫落、指甲脆弱、潰瘍（好發於外側踝或腳趾）或壞疽@@。" },
        { head: "嚴重缺血特殊徵象", body: "==Elevation pallor（抬高蒼白）與 Dependent rubor（下垂潮紅）==同時出現，代表微血管已因長期缺氧而失去自動調節能力，屬於嚴重肢體缺血！", exam: true },
        { head: "床邊必做評估", body: "老師特別叮嚀：看到==下肢遠端難癒合潰瘍，排除感染後務必檢查足背脈搏與上下肢收縮壓比值 ABI（Ankle-Brachial Index）==（正常 0.9–1.3；小於 0.9 提示 PAOD）。" },
        { head: "粥狀斑塊栓塞（Atheromatous / Cholesterol embolism）", body: "又稱 blue toe syndrome。危險因子為==年長者、剛接受侵入性血管處置（如心導管、血管攝影 angiography、血管手術）或抗凝血／溶栓治療後==。皮膚表現為==藍趾（blue toes）、livedo racemosa、點狀出血（petechiae）、潰瘍壞死==。切片檢查（皮膚、腎、肌肉）見血管內 ==cholesterol clefts 為診斷金標準（gold standard）==。" }
      ],
      callout: {
        kind: "trap",
        title: "考題陷阱：為何 Blue Toe Syndrome 摸得到足背脈搏？",
        body: "!!PAOD 塞住的是大中型動脈，故足背脈搏減弱或消失（ABI 下降）!!；而@@膽固醇栓塞是極細小的斑塊微粒塞住末端小動脈@@，主幹動脈仍暢通，因此即使腳趾已經發黑發紫，++足背動脈脈搏往往依然可摸到++，切勿因此排除缺血！"
      }
    },
    {
      layout: "comparison_table",
      title: "Topic 01D｜網狀青斑 Livedo Reticularis vs 樹枝狀青斑 Livedo Racemosa",
      subtitle: "兩者皆為缺血性皮膚病變（ischemic dermopathy）造成的紫羅蘭色網狀紋路，但臨床意義天壤之別",
      source_ref: "PPT p.8｜共筆 p.4, p.19",
      headers: ["比較項目", "網狀青斑 Livedo reticularis", "樹枝狀青斑 Livedo racemosa"],
      rows: [
        ["臨床性質", "==良性、生理性、可逆==", "==病理性、不可逆（permanent）=="],
        ["紋路型態", "==對稱、均勻、完整閉合的環狀（closed rings）==", "==不對稱、不規則、破碎、斷裂不完整的環狀（broken rings）=="],
        ["溫度變化反應", "由==天冷誘發==，回溫後會改善或消失", "==不隨溫度或回溫改善==，持續存在"],
        ["典型族群與相關疾病", "健康年輕至中年女性；亦可見於末梢發紺或部分藥物反應", "==抗磷脂症候群（APS）、血管炎（vasculitis）、動脈／膽固醇栓塞、Sneddon syndrome（腦中風合併廣泛 racemosa）=="],
        ["臨床處置意義", "保暖與觀察即可，通常無需積極檢查", "需積極尋找潛在全身性血管阻塞、自體免疫或血栓病因"]
      ],
      footer: {
        kind: "mnemonic",
        title: "字根秒記法：Reticularis = Regular（規則網狀）；Racemosa = Random / Ruptured（碎裂樹枝狀）",
        body: "只要看到「@@不完整、破碎、不對稱、保暖不退@@」，答案一定是病理性的 ==livedo racemosa==！"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 01E｜Livedo 雙型態影像辨識要訣",
      subtitle: "比較完整網格與破碎樹枝狀分佈的視覺差異",
      source_ref: "PPT p.8",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_7.jpg",
          caption: "==Livedo reticularis（網狀青斑）==：雙側大腿與膝部對稱分佈，形成規則、完整閉合的粉紫網格。"
        },
        {
          image: "lec_06_fig_8.jpg",
          caption: "==Livedo racemosa（樹枝狀青斑）==：雙側臀部與大腿後側可見不對稱、粗糙且斷裂不閉合的樹枝狀紫斑，常見於 APS、血管炎與膽固醇栓塞。"
        }
      ],
      panel_title: "圖表判讀要點",
      prose: "考試若給圖詢問可能診斷或關聯疾病，先看「環有沒有閉合」與「對不對稱」：",
      bullets: [
        { head: "閉合規則細網", body: "指向 Livedo reticularis（良性生理性受寒反應為主）。" },
        { head: "斷裂不規則粗網", body: "指向 Livedo racemosa，應進一步排查 @@APS、動脈栓塞、Sneddon syndrome 或血管炎@@。" }
      ]
    },
    {
      layout: "pathway_steps",
      title: "Topic 01F｜慢性靜脈疾病病程演進與動靜脈潰瘍鑑別",
      subtitle: "靜脈疾病佔美國醫療支出 1–3%；急性脂肪皮膚硬化極易被誤診為蜂窩性組織炎",
      source_ref: "PPT p.9–11｜共筆 p.4–5, p.19–20",
      prose: "慢性靜脈不全（Chronic venous insufficiency）因靜脈瓣膜逆流導致下肢靜脈高壓，危險因子包括@@基因、肥胖、女性、懷孕、久站、手術、創傷、惡性腫瘤@@，臨床依病程分為三階段：",
      steps: [
        {
          step_label: "早期",
          title: "水腫、靜脈曲張與血鐵質色素沉澱",
          detail: "下肢傍晚易凹陷性水腫、出現靜脈曲張（varicose veins）；紅血球滲出血管外分解後留下棕褐色血鐵質（hemosiderin）沉澱。"
        },
        {
          step_label: "停滯期",
          title: "靜脈鬱積性皮膚炎（Stasis dermatitis）",
          detail: "常見於==小腿內側、內踝上方（medial supramalleolar）==，呈現紅色斑塊、脫屑、搔癢、糜爛、結痂甚至水疱（屬於內因性濕疹之一）。"
        },
        {
          step_label: "晚期 A",
          title: "脂肪皮膚硬化（Lipodermatosclerosis, LDS / Sclerosing panniculitis）",
          detail: "好發於==肥胖女性==。==急性發炎期==：小腿前內側紅腫熱痛，!!外觀酷似蜂窩性組織炎（cellulitis-like），常被誤用抗生素無效!!。==慢性纖維期==：皮膚硬化如木頭般（woody induration）並色素沉澱，因小腿與腳踝交界處嚴重纖維化萎縮，形成特徵性的 ==inverted champagne bottle leg（倒置香檳酒瓶腿）==。"
        },
        {
          step_label: "晚期 B",
          title: "白萎縮（Atrophie blanche）與靜脈性潰瘍（Venous ulcers）",
          detail: "==Atrophie blanche==：在纖維化硬化區域上方出現==瓷白色（porcelain-white）、星狀疤痕（stellate scar）==，平坦萎縮且周圍伴色素沉澱與微血管擴張。==靜脈性潰瘍==：通常==淺層、形狀不規則、壓痛、具紅色肉芽潰瘍底部==，好發於==內踝（medial ankle）或沿大／小隱靜脈走行==。"
        }
      ],
      footer: {
        kind: "exam",
        title: "橘字必考比較：腳踝「內側」vs「外側／腳趾」潰瘍",
        body: "PPT 第 9 頁橘色核心原則：==內踝潰瘍（Medial malleolus ulcer）→ 優先考慮靜脈性問題（Venous）；外側踝或腳趾潰瘍（Lateral malleolus / toes）→ 優先考慮動脈阻塞問題（Arterial / PAOD）==！"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 01G｜靜脈鬱積、淋巴水腫與心肺指甲線索圖譜",
      subtitle: "一次掌握倒置香檳瓶腿、白萎縮、象皮腫、杵狀指與黃甲症候群",
      source_ref: "PPT p.10–13｜共筆 p.5–6, p.20",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_9.jpg",
          caption: "==慢性脂肪皮膚硬化（Chronic LDS）==：遠端小腿與腳踝交界處因嚴重纖維化縮窄，上段相對腫脹，呈典型「倒置香檳酒瓶（inverted champagne bottle）」外觀。"
        },
        {
          image: "lec_06_fig_10.jpg",
          caption: "==白萎縮（Atrophie blanche）==：內踝皮膚可見多發瓷白色星狀萎縮疤痕，夾雜周圍紅褐色點狀微血管擴張與色素沉澱。"
        },
        {
          image: "lec_06_fig_11.jpg",
          caption: "==靜脈性潰瘍（Venous ulcer）==：位於內踝上方，邊緣不規則、深度較淺，周圍皮膚常合併色素沉澱或靜脈曲張。"
        },
        {
          image: "lec_06_fig_12.jpg",
          caption: "==Elephantiasis nostras verrucosa==：慢性嚴重淋巴水腫（lymphedema）導致皮膚呈現==疣狀（verrucous）與乳頭狀增生（papillomatosis）的鵝卵石／顆粒狀變化==。"
        },
        {
          image: "lec_06_fig_13.jpg",
          caption: "==杵狀指（Digital clubbing）==：近端指褶與甲板夾角（==Lovibond angle）大於 180 度==（正常小於 160 度），常見於肺癌、間質性肺病（ILD）、發紺性先天性心臟病。"
        },
        {
          image: "lec_06_fig_14.jpg",
          caption: "==黃甲症候群（Yellow nail syndrome）==：排除灰指甲後，若==全部 20 隻指甲變黃、變厚、變彎且生長極慢==，須高度懷疑合併@@淋巴水腫與呼吸道疾病（肋膜積水、支氣管擴張症）@@。"
        }
      ],
      panel_title: "淋巴水腫與指甲考點補充",
      prose: "淋巴水腫（Lymphedema）依發生時間與病因分為先天性與後天性，兩者皆容易併發嚴重細菌感染：",
      bullets: [
        { head: "先天性淋巴水腫", body: "多於兒童或年輕成人發病，常見基因缺陷為 @@VEGFR3（Milroy disease）與 FOXC2（Lymphedema-distichiasis syndrome）@@。" },
        { head: "後天性淋巴水腫", body: "病因包括慢性靜脈疾病、乳癌手術（乳房切除合併放療／腋下淋巴結清除）、寄生蟲感染（如血絲蟲病 filariasis）。" },
        { head: "最重要併發症", body: "==反覆性蜂窩性組織炎（recurrent cellulitis）==，因淋巴引流受阻使局部免疫清除下降，一旦發生++必須積極給予抗生素治療與壓力／皮膚照護++。" },
        { head: "黃甲症候群三聯徵", body: "==黃色厚慢指甲（20 指）＋ 淋巴水腫 ＋ 慢性呼吸道疾病（pleural effusion, bronchiectasis）==。" }
      ]
    },
    {
      layout: "narrative_figure",
      title: "Topic 02｜肝臟疾病之皮膚表現：血管病灶、黃疸、搔癢與 PCT",
      subtitle: "VEGF/bFGF 升高誘發蜘蛛斑；膽紅素 > 3 mg/dL 顯現黃疸；同步補充經典舊題 PCT 與 Terry's nails",
      source_ref: "PPT p.14–17｜共筆 p.7, p.20",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_15.jpg",
          caption: "==蜘蛛斑（Spider angioma）==：中央有一條明顯的供應小動脈（central arteriole），周圍放射狀分出微血管；用玻片或棉棒按壓中央小動脈時整個病灶會變白（blanch）。"
        },
        {
          image: "lec_06_fig_16.jpg",
          caption: "==掌紅斑（Palmar erythema）==：雙側手掌大小魚際肌（thenar and hypothenar eminences）對稱性潮紅。"
        },
        {
          image: "lec_06_fig_17.jpg",
          caption: "==後天性多發斑狀微血管擴張症（TMMA）==：雙側上臂對稱分佈成群的微血管擴張，出現在紅色斑塊（erythematous macules）上，與 B/C 型肝炎、糖尿病或心血管疾病有關。"
        },
        {
          image: "lec_06_fig_18.jpg",
          caption: "==鞏膜黃疸（Scleral icterus）==：富含彈性纖維的鞏膜最容易沉積膽紅素，通常在總血清膽紅素（total serum bilirubin）> 3 mg/dL 時於皮膚、黏膜與鞏膜清晰可見。"
        }
      ],
      prose: "慢性肝病與肝硬化（liver cirrhosis）在皮膚上主要表現為「血管性病灶」、「膽紅素沉積」與「膽汁鬱積性搔癢」三大類；此外，歷年國考與舊老師題庫常考的「Terry's nails」與「緩發性皮膚病變紫質症（PCT）」也整理於下以確保零死角：",
      bullets: [
        { head: "蜘蛛斑（Spider angiomas）", body: "大小從針頭至 2 cm，==好發於上腔靜脈回流區（臉部、頸部、上胸部）==。機轉除雌激素代謝減少外，2026 PPT 特別強調肝硬化患者血漿中 ==VEGF 與 bFGF 顯著升高==導致血管新生。" },
        { head: "掌紅斑（Palmar erythema）", body: "好發於 ==thenar 與 hypothenar eminence（大／小魚際）==；臨床須與==懷孕（正常高雌激素）及化學治療（如化療藥物相關紅斑）==做鑑別。" },
        { head: "TMMA（Telangiectasia macularis multiplex acquisita）", body: "==2026 新投影片重點==：好發於中年人，表現為@@對稱分佈、成群的微血管擴張位於紅色斑塊上@@，主要位於==雙側上臂==（可延伸至前臂、肩膀、胸部 V 區、背或大腿），與==肝炎（HBV/HCV）、糖尿病或心血管疾病==有關。" },
        { head: "黃疸與膽汁鬱積性搔癢（Cholestatic pruritus）", body: "Total bilirubin > 3 mg/dL 時明顯可見；膽汁鬱積搔癢劇烈且難治，==通常在四肢最嚴重==，尤其常見於 ==PBC（原發性膽道性膽管炎）、PSC（硬化性膽管炎）與膽道阻塞==。" },
        { head: "補充｜泰瑞氏甲（Terry's nails）與肝病關聯", body: "（歷年內科／皮膚科常考）指甲近端約 80% 呈現霧面毛玻璃樣泛白（半月弧消失），僅遠端剩 0.5–3 mm 窄窄的粉紅或褐色帶，最常見於@@肝硬化（約 80% 患者）@@，亦可見於充血性心衰竭與第 2 型糖尿病。" },
        { head: "補充｜緩發性皮膚病變紫質症（Porphyria cutanea tarda, PCT，107–116 舊題高頻）", body: "最常見的紫質症（屬於@@非急性／皮膚型紫質症@@），缺乏肝臟酵素 ==Uroporphyrinogen decarboxylase（UROD）==。可為偶發或遺傳，常見誘發因子為@@酒精、雌激素／口服避孕藥、C 型肝炎、鐵質過高（血清鐵與 ferritin 上升）、六氯苯（hexachlorobenzene）@@。表現：日光曝露處（手背）皮膚脆弱、==水疱、糜爛、粟丘疹（milia）、顴骨多毛症（hypertrichosis，非無毛！）==；無論日照或防曬處皆可能出現@@硬皮樣變化（sclerodermoid change）@@。切片為@@無發炎細胞浸潤的表皮下水疱（cell-poor subepidermal blister）且血管壁周圍可見 PAS 陽性透明物質@@；Wood's lamp 下尿液呈@@珊瑚紅／粉紅螢光@@。治療++首選為放血術（phlebotomy）降低鐵負荷，無法放血時才改用低劑量 chloroquine（高劑量會引發急性肝毒性）++。" }
      ],
      callout: {
        kind: "basic",
        title: "考古風向提醒：為何 116-12 考 PCT 與肝病？",
        body: "116 級以前舊老師極愛考 PCT（107–116 共出現 7 題！）；何翊芯醫師接手後已將講義重心轉向蜘蛛斑、掌紅斑、TMMA、黃疸與膽汁鬱積搔癢，但建議花 2 分鐘記住 PCT 關鍵字（UROD 缺乏、放血首選、無發炎細胞表皮下水疱、Wood's lamp 紅螢光）以備不時之需。"
      }
    },
    {
      layout: "narrative_figure",
      title: "Topic 03｜腎臟疾病之皮膚表現：尿毒搔癢、鈣化性小動脈病與透析病變",
      subtitle: "ESRD 病人的疼痛性網狀紫斑與黑色焦痂是「致命急症 Calciphylaxis」，一年死亡率高達 50%！",
      source_ref: "PPT p.18–21｜共筆 p.8, p.20–21",
      fig_pos: "right",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_19.jpg",
          caption: "==鈣化性小動脈病（Calciphylaxis）==：下肢出現劇痛的紫羅蘭色斑駁並迅速壞死，進展為境界分明的黑色壞死焦痂（necrotic eschars）與深部潰瘍。"
        },
        {
          image: "lec_06_fig_20.jpg",
          caption: "==透析性水皰／類紫質症（Pseudoporphyria of dialysis）==：陽光曝露的手背出現皮膚脆弱、水疱與糜爛結痂，外觀酷似 PCT 但血中及尿中紫質正常。"
        },
        {
          image: "lec_06_fig_21.jpg",
          caption: "==後天性穿透性皮膚病（Acquired perforating dermatosis）==：末期腎病或糖尿病患者於四肢伸側或軀幹出現丘疹，中央帶有緊實的==角質栓（central keratotic plug）==，常因搔抓呈現線狀（Koebner 現象）。"
        }
      ],
      prose: "慢性腎臟病（CKD）與末期腎病（ESRD）透析患者常出現極具辨識度的皮膚病變，其中 Calciphylaxis（鈣化性防禦／鈣化性小動脈病）屬於內科與皮膚科聯合急症：",
      bullets: [
        { head: "腎性搔癢（Uremic / CKD-associated pruritus）", body: "高達 ==90% 接受血液透析（hemodialysis）==的患者會發生。機轉為多重因素：皮膚乾燥（xerosis）、周邊神經病變、肥大細胞增生與組織胺、維生素 A 升高、副甲狀腺素（PTH）與發炎細胞激素上升。皮膚原發病灶可能看起來完全正常，僅見長期搔抓造成的次發性改變（==苔癬化 lichenification、抓痕 excoriation、色素沉澱==）。" },
        { head: "鈣化性小動脈病（Calciphylaxis）★極重要急症", body: "因 ==ESRD 鈣與磷恆定調控失衡（如高血磷、次發性副甲狀腺亢進）導致皮下小動脈血管壁鈣化與血栓阻塞，引發缺血性壞死==。臨床特徵：初期為==下肢極度劇痛、紫羅蘭色斑駁（violaceous mottling）或網狀青斑==；後期迅速進展為==黑色壞死焦痂（necrotic eschars）與深層潰瘍==。==一年死亡率高達 50% 以上，主要死因為敗血症（sepsis）==。", exam: true },
        { head: "透析性水皰（Pseudoporphyria）", body: "於==日光曝露部位（尤其手背）出現皮膚脆弱、水疱與破皮==。外觀與病理幾乎和 PCT 一模一樣，最大鑑別點是 ==porphyrins（紫質）檢驗完全正常==。" },
        { head: "後天性穿透性皮膚病（Acquired perforating dermatosis, APD）", body: "常見於 ==ESRD 與糖尿病患者==（注意：!!不屬於肝病常見表現!!，為 116-12 考點）。病生理為對外傷（如慢性腎性搔癢導致的搔抓）之反應，引發真皮膠原蛋白或彈性纖維的@@經表皮排除（transepidermal elimination）@@。外觀類似結節性癢疹，典型病灶為==中央帶有充滿痂皮與角質栓（central keratotic plug）的丘疹==，常沿軀幹或四肢伸側呈線狀分佈。" },
        { head: "補充｜半紅半白甲（Half-and-half nails / Lindsay's nails）與腎源性全身纖維化（NSF）", body: "（歷年常考補充）@@Lindsay's nails（Half-and-half nails）@@：指甲近端呈白色、遠端 20–60% 呈紅褐色且界線分明，最具代表性的腎衰竭指甲徵象（對比肝病的 Terry's nails 遠端僅 1–2 mm 窄帶）。@@腎源性全身纖維化（Nephrogenic systemic fibrosis, NSF）@@：重度腎衰竭患者施打含釓（Gadolinium）MRI 顯影劑後，四肢皮膚出現對稱性木質樣硬化斑塊，應嚴格避免高風險線性 gadolinium 製劑。" }
      ]
    },
    {
      layout: "comparison_table",
      title: "Topic 04A｜糖尿病皮膚病變三大機轉與黃瘤（Xanthoma）亞型總整理",
      subtitle: "先搞懂糖尿病為何傷皮膚，再區分各種黃瘤對應的高血脂類型",
      source_ref: "PPT p.22–26｜共筆 p.9–10, p.21, p.24–25",
      headers: ["黃瘤／病變名稱", "好發解剖位置與外觀特徵", "對應血脂異常與臨床關聯"],
      rows: [
        ["==突發性黃瘤 Eruptive xanthoma==", "==臀部與四肢伸側==突然成群冒出黃橘色丘疹（通常無症狀）", "==最常與控制不佳的糖尿病有關==；代表嚴重高三酸甘油酯血症（==TG 常 > 1000 mg/dL==），有==急性胰臟炎==風險"],
        ["==眼瞼黃斑瘤 Xanthelasma==", "上下眼瞼內側對稱性柔軟黃色斑塊（!!無痛無癢!!，非好發於前臂）", "約 50% 患者血脂正常，其餘可伴高膽固醇血症（LDL 上升）"],
        ["==肌腱黃瘤 Tendinous xanthoma==", "阿基里斯腱（Achilles tendon）或手背伸肌腱上深部硬結節", "家族性高膽固醇血症（Familial hypercholesterolemia, Type IIa）"],
        ["扁平黃瘤 Planar xanthoma", "手掌紋（palmar creases）或全身廣泛扁平黃橘斑塊", "膽汁鬱積性肝病（PBC）或單株伽瑪球蛋白病變／多發性骨髓瘤"],
        ["結節性黃瘤 Tuberous xanthoma", "手肘、膝蓋等壓力關節處無痛融合黃紅結節", "家族性異常脂蛋白血症（Type III）或嚴重高膽固醇／高三酸甘油酯血症"]
      ],
      footer: {
        kind: "basic",
        title: "2026 PPT 糖尿病皮膚病變三大機轉分類",
        body: "① ==葡萄糖與胰島素恆定異常==：Diabetic thick skin、關節活動受限、硬化性水腫（Scleredema）、突發性黃瘤、黑棘皮症。② ==神經／血管／免疫異常==：下肢潰瘍（糖尿病足）、皮膚感染（念珠菌、蜂窩性組織炎）。③ ==相關但機轉未明==：脂膜樣壞死（NL）、環狀肉芽腫（GA）、糖尿病性皮膚病變（diabetic dermopathy）、後天性穿透性皮膚病（APD）、糖尿病性水疱（bullosis diabeticorum）。"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 04B｜糖尿病高頻表徵圖譜（一）：黑棘皮症、祈禱手、突發性黃瘤與足潰瘍",
      subtitle: "檢查糖尿病患務必看四處：後頸腋下皺褶、雙手合掌、伸側臀部與足底受壓點",
      source_ref: "PPT p.24–27｜共筆 p.9–10, p.21",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_22.jpg",
          caption: "==黑棘皮症（Acanthosis nigricans）==：腋下對稱性棕色至灰黑色、天鵝絨般柔軟（velvety）且伴乳頭狀增生之斑塊，是胰島素阻抗的經典標記。"
        },
        {
          image: "lec_06_fig_23.jpg",
          caption: "==關節活動受限（Limited joint mobility）— Prayer sign==：雙手合十時因手指與關節周圍結締組織無痛性緊縮增厚，導致手掌與指間無法完全貼合（注意：這不是關節炎 arthropathy）。"
        },
        {
          image: "lec_06_fig_24.jpg",
          caption: "==突發性黃瘤（Eruptive xanthomas）==：四肢伸側或臀部密集黃橘色小丘疹，見此徵象++應立即抽血檢查三酸甘油酯（TG），防範急性胰臟炎++。"
        },
        {
          image: "lec_06_fig_25.jpg",
          caption: "==糖尿病足潰瘍（Diabetic foot ulcer）==：好發於大腳趾與足底第一、二蹠骨頭等受壓處，潰瘍周圍有一圈厚繭（callus rim），若探針可觸及骨頭（probe-to-bone positive）需高度懷疑併發==骨髓炎（osteomyelitis）==。"
        }
      ],
      panel_title: "黑棘皮症與糖尿病硬皮症補充",
      prose: "除了圖像所示四項，還須牢記黑棘皮症的良惡性警示線與糖尿病硬皮症：",
      bullets: [
        { head: "黑棘皮症（Acanthosis nigricans）", body: "民眾最有警覺的變化，好發後頸外側、腋下、腹股溝，與胰島素阻抗（肥胖、糖尿病、PCOS）相關。!!若在老年人突然發生、快速廣泛擴散或侵犯口腔黏膜，必須警戒惡性腫瘤（胃癌佔 60%）!!。" },
        { head: "糖尿病硬皮症（Scleredema diabeticorum）", body: "影響 2.5–14% 糖友，最初出現在==上背部與頸部==，呈現==無痛、非凹陷（nonpitting）、木質般、橘皮樣（peau d'orange）增厚硬化==，患部痛觸覺減弱且上肢頸部活動受限；機轉為纖維母細胞過度製造膠原蛋白與黏多醣（如玻尿酸）。" }
      ]
    },
    {
      layout: "narrative_figure",
      title: "Topic 04C｜糖尿病高頻表徵圖譜（二）與甲狀腺亢進（Graves Disease）",
      subtitle: "看懂前脛部的三大糖尿病病灶與甲狀腺亢進的非凹陷性脛前黏液水腫",
      source_ref: "PPT p.28–30｜共筆 p.10–11, p.21",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_26.jpg",
          caption: "==脂膜樣壞死（Necrobiosis lipoidica, NL）==：前脛部界線清楚的黃褐色斑塊，邊緣紫紅隆起硬化，中央萎縮呈黃橘色並見微血管擴張，具「==瓷釉光澤（glazed-porcelain sheen）==」。"
        },
        {
          image: "lec_06_fig_27.jpg",
          caption: "==糖尿病性皮膚病變（Diabetic dermopathy）==：雙側脛前區多發小塊萎縮性棕色斑點（shin spots），完全無症狀且無需治療。"
        },
        {
          image: "lec_06_fig_28.jpg",
          caption: "==糖尿病性水疱（Bullosis diabeticorum）==：下肢突然自發性冒出無痛、不癢的緊繃大水疱（tense bullae），2–5 週內可自癒且少留疤痕，須與類天疱瘡（BP）鑑別。"
        },
        {
          image: "lec_06_fig_29.jpg",
          caption: "==脛前黏液水腫（Pretibial myxedema）==：Graves disease 典型甲狀腺皮膚病變，雙小腿前側與足背可見無痛、==非凹陷（nonpitting）==、蠟樣（waxy）結節與斑塊。"
        }
      ],
      prose: "小腿前側（pretibial / shins）是內分泌疾病表現的大本營，鑑別重點在於病灶的「顏色、質地、邊緣與水疱有無」：",
      bullets: [
        { head: "脂膜樣壞死（NL）", body: "老師提醒「有特色但不常見（僅 < 1% 糖友，但患者中多數有 DM）」。早期為紅褐色丘疹結節，晚期中央萎縮黃橘色＋微血管擴張呈==瓷釉光澤（glazed-porcelain）==，病灶內可能感覺喪失（anesthesia）或潰瘍。" },
        { head: "糖尿病性皮膚病變（Diabetic dermopathy）", body: "糖友最常見的皮膚標記之一，為==脛前區小萎縮性棕色斑點（macules）==，無症狀、免治療。" },
        { head: "甲狀腺功能亢進（Hyperthyroidism / Graves disease）", body: "經典三聯徵：==自體免疫甲狀腺疾病 ＋ 眼病變（ophthalmopathy）＋ 甲狀腺皮膚病變（thyroid dermopathy / pretibial myxedema）==。其他全身表徵：皮膚搔癢、頭髮柔軟細薄伴瀰漫性非疤痕掉髮；指甲==柔軟、有光澤且脆弱、生長速度加快，並可能出現甲床分離（onycholysis / Plummer's nails）==。" }
      ]
    },
    {
      layout: "comparison_table",
      title: "Topic 05A｜紅斑性狼瘡皮膚表現光譜：ACLE · SCLE · CCLE (DLE)",
      subtitle: "從「閃避鼻唇溝／指關節」到「不留疤 vs 萎縮性疤痕」一表分清",
      source_ref: "PPT p.32–35｜共筆 p.12, p.21–22",
      headers: ["亞型", "典型皮膚形態與解剖特徵", "疤痕與色素變化", "與系統性紅斑狼瘡（SLE）關聯與抗體"],
      rows: [
        ["==急性皮膚型 ACLE==", "局部型：==顴骨／蝶形紅斑（Malar rash），不侵犯鼻唇溝（spares nasolabial folds）==；廣泛型：光敏感斑丘疹，==手背避開指關節（spares knuckles）==，伴甲周紅斑微血管擴張", "一般癒合後不留疤痕", "==關聯性最高==：約 ==35–60% 的 SLE 患者==會出現（anti-dsDNA, anti-Sm 陽性率高）"],
        ["==亞急性皮膚型 SCLE==", "==環狀（annular）或丘疹鱗屑／乾癬樣（papulosquamous）斑塊==，位於日照部位（上背、肩膀、V 字領、手臂伸側）", "==不留疤痕（non-scarring）==，但可能留有膚色不均（dyspigmentation）", "關聯性中等；與 ==anti-Ro/SSA== 高度相關；!!需考慮藥物誘發（drug-induced SCLE）!!"],
        ["==慢性皮膚型 CCLE（以盤狀 DLE 最常見）==", "活性期：紅斑、鱗屑、==毛囊角質栓塞（follicular plugging）==、邊緣色素沉澱；慢性期：中央萎縮、微血管擴張、色素減退；好發臉、頭皮、耳朵（conchal bowl）、V 區", "==會留下中央萎縮性疤痕（central atrophic scarring）與頭皮疤痕性落髮（scarring alopecia）==", "關聯性低：侷限性 DLE 僅約 ==5% 進展為 SLE=="]
      ],
      footer: {
        kind: "trap",
        title: "必考手背對決：ACLE 避開關節（Knuckle sparing）vs 皮肌炎 Gottron 專挑關節",
        body: "看手背紅疹的位置即可秒殺 117-26 考題：紅斑性狼瘡的泛發性 ACLE 出現在@@指節「之間」的皮膚，避開 MCP/IP 關節突@@；皮肌炎的 ==Gottron papules 則正好長在 MCP 與 PIP/DIP 關節「正上方」的伸側==！"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 05B｜皮膚型紅斑性狼瘡臨床影像圖譜",
      subtitle: "精準辨識鼻唇溝保留、指節閃避、環狀斑塊與毛囊角質栓塞",
      source_ref: "PPT p.33–35｜共筆 p.12",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_30.jpg",
          caption: "==局部型 ACLE（Malar / Butterfly rash）==：雙頰與鼻樑對稱性紅斑水腫，特徵是==鼻唇溝（nasolabial folds）明顯不受侵犯（sparing）==。"
        },
        {
          image: "lec_06_fig_31.jpg",
          caption: "==廣泛型 ACLE（手背）==：紅斑丘疹分佈於指節之間的指背皮膚，==MCP 與 IP 關節伸側處完全乾淨（knuckle sparing）==，與皮肌炎恰好相反。"
        },
        {
          image: "lec_06_fig_32.jpg",
          caption: "==亞急性皮膚型 SCLE==：上背部日照區域出現多發融合的環狀／多環狀紅斑，無中央硬化萎縮疤痕。"
        },
        {
          image: "lec_06_fig_33.jpg",
          caption: "==盤狀紅斑性狼瘡 DLE==：下頷與頸部出現界線清楚的紅斑，邊緣活性紅腫伴鱗屑與毛囊角質栓塞，中央已形成白色萎縮性疤痕與色素脫失。"
        }
      ],
      panel_title: "影像核心對照",
      prose: "共筆特別註記：Topic Five 因前面馬聖翔醫師已授課，何老師今年上課快速帶過，但 PPT 仍保留橘色標記重點且 117-26 直接考出狼瘡與皮肌炎手部鑑別。",
      bullets: [
        { head: "鼻唇溝保留的鑑別", body: "Malar rash 避開鼻唇溝；相反地，脂漏性皮膚炎或酒糟（rosacea）常侵犯鼻唇溝。" },
        { head: "SCLE 常見誘發藥物", body: "Thiazide 類利尿劑、鈣離子通道阻斷劑、Terbinafine、PPI 與 TNF-α 抑制劑等，遇到高齡新發 SCLE 務必核對用藥史。" }
      ]
    },
    {
      layout: "narrative_figure",
      title: "Topic 05C｜皮肌炎（Dermatomyositis, DM）診斷徵象與自體抗體光譜",
      subtitle: "成人新發皮肌炎務必篩檢惡性腫瘤（台灣尤其注意鼻咽癌與卵巢癌）；抗體決定預後",
      source_ref: "PPT p.36–38｜共筆 p.13–14, p.22",
      fig_pos: "right",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_34.jpg",
          caption: "==紫羅蘭眼瞼徵（Heliotrope sign）==：上眼瞼呈現紫紅色紅斑合併水腫，是皮肌炎 Sontheimer 主要診斷標準之一。"
        },
        {
          image: "lec_06_fig_35.jpg",
          caption: "==Gottron papules==：位於掌指關節（MCP）與近／遠端指間關節（PIP/DIP）伸側的紫紅色扁平丘疹或斑塊，為皮肌炎具診斷特異性（pathognomonic）之表徵。"
        },
        {
          image: "lec_06_fig_36.jpg",
          caption: "==V 領徵（V-neck sign）==：前胸 V 字領日照暴露區出現瀰漫性皮膚異色症（photodistributed poikiloderma），後上背同類表現則稱披肩徵（shawl sign）。"
        }
      ],
      prose: "皮肌炎為皮膚與近端骨骼肌發炎疾病（女性多於男性，呈雙峰年齡分佈：兒童 5–14 歲、成人 45–64 歲）。若具備典型皮膚表現但無明顯肌無力，稱為臨床無肌炎性皮肌炎（CADM，含無肌炎 amyopathic 與低肌炎 hypomyopathic）：",
      bullets: [
        { head: "三大主要皮膚診斷標準（Sontheimer）", body: "==Heliotrope sign、Gottron papules（丘疹在關節上）、Gottron sign（手肘／膝蓋等伸側紅斑）==；另見 V-neck / shawl sign、甲周微血管擴張（periungual telangiectasia）與技工手（mechanic's hands，食指拇指外側粗糙皸裂）。" },
        { head: "系統性與癌症篩檢重點", body: "肺部：==間質性肺病（ILD）影響約 20% 患者，是最主要的發病與死亡原因==。癌症：約 ==10–20% 成人患者合併內部惡性腫瘤（台灣常見鼻咽癌 NPC、卵巢癌、肺癌）==，故成人新診斷 DM 一律須做癌症篩檢！兒童型（Juvenile DM）易見皮下鈣化（calcinosis cutis）、血管病變與脂肪失養症。" },
        { head: "肌炎特異抗體（MSAs）六大金鑰", body: "1. ==Anti-MDA5：快速進展性間質性肺病（RP-ILD，尤其亞洲人高危險）、皮膚潰瘍、手掌丘疹（palmar papules），常見於 CADM==。\n2. ==Anti-TIF1-γ：成人癌症風險最高、嚴重廣泛皮膚病灶==。\n3. Anti-NXP2：成人癌症風險、皮下鈣化與水腫。\n4. Anti-Mi-2：典型 DM、CK 高、對類固醇反應與預後最佳。\n5. Anti-synthetase（如 Jo-1）：抗合成酶症候群（ILD、技工手、關節炎、雷諾現象、發燒）。\n6. Anti-SAE：皮膚症狀先於肌炎出現、常伴吞嚥困難（dysphagia）。" }
      ],
      callout: {
        kind: "exam",
        title: "2026 橘字焦點：Anti-MDA5 與 Anti-TIF1-γ",
        body: "PPT 第 38 頁特別將 ==Anti-MDA5（亞洲人快速進展型 ILD＋潰瘍＋手掌丘疹）== 與 ==Anti-TIF1-γ（成人癌症風險＋嚴重皮膚病）== 標為橘色，屬於目前臨床風濕與皮膚科最熱門考點！"
      }
    },
    {
      layout: "contrast_columns",
      title: "Topic 05D｜系統性硬化症（Systemic Sclerosis, SSc）雙亞型與臨床病程",
      subtitle: "早期抓雷諾現象與浮腫手指，晚期區分彌漫型（腎危象）vs 局限型（CREST 與 PAH）",
      source_ref: "PPT p.39–40｜共筆 p.14–15, p.22",
      columns: [
        {
          title: "彌漫型 Diffuse cutaneous SSc (dcSSc)",
          prose: "核心機轉為血管病變、發炎與皮膚及多器官廣泛纖維化，病程進展較快。",
          bullets: [
            { head: "皮膚硬化範圍", body: "==近端為主（proximal skin sclerosis）==：除了肢端與臉部，更向上侵犯==上臂、大腿與軀幹==。" },
            { head: "雷諾現象時序", body: "雷諾現象（Raynaud phenomenon：遇冷或壓力時血管痙攣呈白→藍→紅三色變化）出現時間==與皮膚硬化相近==。" },
            { head: "相關自體抗體", body: "==Anti-Scl-70（anti-topoisomerase I）或 Anti-RNA polymerase III（anti-RNAP III）==。" },
            { head: "高風險器官併發症", body: "==心肺受累機率高（間質性肺纖維化），且約 10–15% 患者可能發生致命的硬皮症腎危象（scleroderma renal crisis）==（特別是 anti-RNAP III 陽性或使用高劑量類固醇者）。", exam: true }
          ]
        },
        {
          title: "局限型 Limited cutaneous SSc (lcSSc)",
          prose: "進程較緩慢，早年常先表現長達數年的單純雷諾現象。",
          bullets: [
            { head: "皮膚硬化範圍", body: "==末梢為主（distal to elbows / knees）與臉部==，不侵犯近端軀幹與上臂大腿。" },
            { head: "雷諾現象時序", body: "雷諾現象通常在皮膚硬化出現==前數年==即已發生。" },
            { head: "相關自體抗體", body: "==抗中心粒抗體（Anti-centromere antibodies）==。" },
            { head: "經典 CREST 亞型與併發症", body: "國考經典 ==CREST 症候群==：@@C（Calcinosis cutis 皮下鈣化）、R（Raynaud phenomenon 雷諾現象）、E（Esophageal dysfunction 食道蠕動障礙／逆流）、S（Sclerodactyly 硬指症）、T（Telangiectasia 微血管擴張）@@。內臟主要併發症為==孤立性肺動脈高壓（isolated PAH）==。", exam: true }
          ]
        }
      ],
      footer: {
        kind: "basic",
        title: "早期線索與其他結締組織／血管炎鑑別補充",
        body: "① SSc 早期線索：> 90% 出現@@雷諾現象@@（常為首發徵象）、非凹陷性@@浮腫手指（puffy fingers）@@、約 50% 出現指尖潰瘍與指腹組織缺損（pulp loss）。\n② 臨床延伸（貝賽特氏病 Behçet disease）：若遇到反覆口腔痛性潰瘍（每年 ≥ 3 次）、生殖器潰瘍、葡萄膜炎與皮膚結節性紅斑／毛囊炎樣丘疹，且針刺反應（pathergy test）陽性，須鑑別 Behçet disease（HLA-B51 相關全身性血管炎）。"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 05E｜系統性硬化症早晚期視覺線索圖譜",
      subtitle: "從指尖缺血缺損到硬指症、鹽胡椒色素異常與面具臉",
      source_ref: "PPT p.39–40",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_37.jpg",
          caption: "==指尖潰瘍與指腹缺損（Digital ulcers & pulp loss）==：反覆雷諾血管痙攣與微血管病變導致指端嚴重缺血、壞疽與指腹組織萎縮缺損。"
        },
        {
          image: "lec_06_fig_38.jpg",
          caption: "==硬指症與鹽胡椒皮膚（Sclerodactyly & salt-and-pepper skin）==：手指皮膚緊繃發亮並屈曲攣縮，手背可見混合色素減退與色素增生（白點黑底如鹽與胡椒）。"
        },
        {
          image: "lec_06_fig_39.jpg",
          caption: "==面具臉（Mask-like facies）==：臉部皮膚緊繃失去表情皺紋，伴==小口症（microstomia，口周放射狀皺紋）==、鷹勾鼻（beaked nose）與臉頰點片狀微血管擴張。"
        }
      ],
      panel_title: "圖片判讀提示",
      prose: "Salt-and-pepper（鹽胡椒）色素變化在深膚色患者特別明顯，特點是毛囊周圍色素保留（像胡椒）襯托周圍色素脫失（像鹽），容易與白斑（vitiligo）混淆，但同時合併硬皮症緊繃感即可區分。",
      bullets: [
        { head: "為何 SSc 患者禁止隨意使用高劑量類固醇", body: "高劑量全身性類固醇是誘發 dcSSc 發生@@硬皮症腎危象（惡性高血壓＋急性腎損傷）@@的重要危險因子，++治療腎危象首選 ACEi++。" }
      ]
    },
    {
      layout: "criteria_checklist",
      title: "Topic 06A｜何時懷疑皮膚副腫瘤症候群？Curth 五大假說與紅旗警訊",
      subtitle: "副腫瘤症候群是腫瘤分泌激素／細胞激素或免疫交叉反應的「遠距效應」，並非癌細胞皮膚轉移！",
      source_ref: "PPT p.41–42｜共筆 p.16",
      criteria_meta: "Curth's Postulates（符合愈多項，與潛在惡性腫瘤的因果關聯愈強）",
      bullets: [
        { head: "1. 同時發生（Concurrent onset）", body: "皮膚病灶與內臟腫瘤出現的時間點相近（皮膚表現常為隱匿癌症的首發徵兆）。" },
        { head: "2. 病程平行同步（Parallel course）", body: "皮膚病灶隨著腫瘤切除或治療而明顯改善，也會隨著腫瘤復發轉移而再度惡化。" },
        { head: "3. 特定腫瘤關聯（Specific tumor）", body: "某種特定皮膚病灶高度對應特定種類或解剖部位的腫瘤（如 NME 對應升糖素瘤、Bazex 對應上呼吸消化道 SCC）。" },
        { head: "4. 罕見皮膚病（Uncommon dermatosis）", body: "該皮膚病在一般健康族群中極為罕見，若出現則腫瘤機率大幅攀升。" },
        { head: "5. 臨床警示紅旗（Red flags）", body: "==突然急性發作（abrupt onset）、高齡患者、病灶極為廣泛或位於非典型部位（如黏膜）、對常規皮膚科治療完全無效==。" }
      ],
      trap: {
        kind: "trap",
        title: "概念釐清：副腫瘤症候群 vs 皮膚轉移 vs 柏哲德氏病（Paget's disease）",
        body: "① ==副腫瘤症候群（Paraneoplastic）==皮膚切片內「沒有」癌細胞，是遠端腫瘤分泌因子或自體抗體引起。② @@乳房／乳房外柏哲德氏病（Mammary / Extramammary Paget's disease）@@則屬於「表皮內腺癌浸潤（切片可見 Paget cells）」，臨床表現為乳頭乳暈或會陰部單側濕疹樣紅斑且對類固醇無效，分別提示潛在乳癌（DCIS/IDC）或皮膚附屬器／直腸／泌尿生殖道惡性腫瘤。"
      }
    },
    {
      layout: "comparison_table",
      title: "Topic 06B｜十大皮膚副腫瘤症候群「皮疹 ↔ 癌症」速查總表",
      subtitle: "PPT 第 43 頁完整對照表：依五大臨床型態分類，考前背熟此表即可秒殺所有配對題",
      source_ref: "PPT p.43–48｜共筆 p.16–18, p.22–23",
      headers: ["臨床分類", "副腫瘤皮膚病名稱", "典型皮膚表現與關鍵字", "主要關聯惡性腫瘤與關聯強度"],
      rows: [
        ["角化過度型 Hyperkeratotic", "==惡性黑棘皮症 Malignant AN==", "==老年人突然出現、快速廣泛擴散、侵犯口腔等黏膜==之天鵝絨斑塊", "==胃腺癌（Gastric adenocarcinoma，約 60%）==｜關聯強"],
        ["角化過度型 Hyperkeratotic", "牛肚手 Tripe palms", "手掌粗厚天鵝絨化、==皮紋極度加深如牛肚（exaggerated dermatoglyphics）==", "==肺癌（單獨出現時）、胃癌（合併 AN 時）==｜> 90%"],
        ["角化過度型 Hyperkeratotic", "==Leser-Trélat sign==", "短期內==突然大量冒出且劇烈搔癢的脂漏性角化病（eruptive, pruritic SKs）==", "==消化道腺癌（GI adenocarcinoma，非肺腺癌！）==、淋巴增生疾病｜具爭議但必考"],
        ["肢端與鱗屑型 Acral & Scaly", "==Bazex syndrome（Acrokeratosis paraneoplastica）==", "==耳朵（耳輪）、鼻子與手指／腳趾==出現==乾癬樣斑塊==，常伴疼痛性==甲周炎與甲下角化==", "==上呼吸消化道鱗狀細胞癌（Upper aerodigestive SCC）==｜~100%"],
        ["肢端與鱗屑型 Acral & Scaly", "後天性魚鱗病 Acquired ichthyosis", "成人發病、軀幹與四肢伸側全身對稱==板狀魚鱗樣脫屑，屈側相對保留==", "==何杰金氏淋巴瘤（Hodgkin lymphoma）==｜強度不定"],
        ["發炎型 Inflammatory", "旋環紅斑 Erythema gyratum repens", "快速游走（每日移動可達 1 cm）的同心波紋狀==木紋紅斑（wood-grain erythema）==", "==肺癌（Lung cancer）==｜~70%"],
        ["發炎型 Inflammatory", "==壞死性游走性紅斑 Necrolytic migratory erythema (NME)==", "==口周與腹股溝==環狀／地圖狀糜爛結痂，常伴==口角炎（angular cheilitis）與舌炎（glossitis）==", "==胰臟升糖素瘤（Glucagonoma）==｜疾病標誌 Hallmark"],
        ["嗜中性球型 Neutrophilic", "史維特氏症候群 Sweet syndrome", "突發高燒＋壓痛紅色水腫斑塊；警訊：==水疱潰瘍、口腔黏膜、貧血或血小板異常==", "==急性骨髓性白血病（AML）==｜約 21%"],
        ["嗜中性球型 Neutrophilic", "==壞疽性膿皮症 Pyoderma gangrenosum (PG)==", "痛性潰瘍具==紫紅色潛行性邊緣（violaceous undermined borders）==；非典型為上肢水疱型", "血液惡性腫瘤（==AML、多發性骨髓瘤 myeloma==）；另多與 IBD 相關｜4–20%"],
        ["危及生命型 Life-threatening", "==副腫瘤性天皰瘡 Paraneoplastic pemphigus (PNP)==", "==頑固性、劇痛且出血結痂的口腔炎（intractable painful stomatitis）==＋多形性皮膚水疱", "==非何杰金氏淋巴瘤（NHL）、慢性淋巴性白血病（CLL）、Castleman disease==｜~100%，死亡率極高"],
        ["危及生命型 Life-threatening", "後天性絨毛過度生長症 Hypertrichosis lanuginosa acquisita", "臉部與耳朵突然長出柔軟細長的白色／無色素新生絨毛（\"malignant down\"）", "男性：==肺癌、大腸直腸癌==；女性：==大腸直腸癌、肺癌、乳癌==｜~100%"]
      ],
      footer: {
        kind: "exam",
        title: "117 新考題實證：這張表直接命中兩題！",
        body: "117-25 考 ==NME ↔ Glucagonoma==；117-28 考 ==Leser-Trélat sign ↔ 腸胃道腺癌（而非肺腺癌）==！務必把每一格「皮膚關鍵字 ↔ 對應腫瘤」滾瓜爛熟。"
      }
    },
    {
      layout: "figure_study",
      title: "Topic 06C｜副腫瘤臨床圖譜（一）：角化過度型、肢端鱗屑型與發炎型",
      subtitle: "記住這些過目不忘的特殊皮膚圖像：口腔乳突增生、牛肚掌紋、木紋紅斑與口周糜爛",
      source_ref: "PPT p.44–46",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_40.jpg",
          caption: "==惡性黑棘皮症（口腔侵犯）==：上下唇與舌背出現廣泛鵝卵石狀乳突增生，見到黏膜受累的黑棘皮症高度指向胃癌（60%）。"
        },
        {
          image: "lec_06_fig_41.jpg",
          caption: "==牛肚手（Tripe palms）==：手掌天鵝絨狀增厚且皮紋脊線極度深陷，外觀如反芻動物胃壁（牛肚），> 90% 合併肺癌或胃癌。"
        },
        {
          image: "lec_06_fig_42.jpg",
          caption: "==Leser-Trélat sign==：老年人背部短期內暴發性長出數十至數百顆搔癢的脂漏性角化症（老人斑），對應消化道腺癌。"
        },
        {
          image: "lec_06_fig_43.jpg",
          caption: "==Bazex syndrome==：趾端腫脹、疼痛性甲周炎與明顯甲下角化過度（亦常見於耳輪與鼻尖乾癬樣斑塊），100% 關聯上呼吸消化道 SCC。"
        },
        {
          image: "lec_06_fig_44.jpg",
          caption: "==後天性魚鱗病（Acquired ichthyosis）==：成人四肢伸側出現乾燥褐色多角形板狀鱗屑，屈側皮膚乾淨，最常見對應 Hodgkin lymphoma。"
        },
        {
          image: "lec_06_fig_45.jpg",
          caption: "==旋環紅斑（Erythema gyratum repens）==：腋下與上臂呈現平行波浪狀、如木頭年輪紋路般的紅斑，約 70% 關聯肺癌。"
        },
        {
          image: "lec_06_fig_46.jpg",
          caption: "==壞死性游走性紅斑（NME）==：口周、唇緣與下頷出現對稱性紅斑、脫屑、結痂與糜爛，伴明顯口角炎，為胰臟升糖素瘤（glucagonoma）經典標誌。"
        }
      ],
      panel_title: "第一組圖譜記憶重點",
      prose: "這七張圖幾乎都是皮膚科教科書（Bolognia）經典原圖：",
      bullets: [
        { head: "口腔＋手掌＋背部一起出現", body: "Malignant AN ＋ Tripe palms ＋ Leser-Trélat 常可在同一位胃腸道腺癌或肺癌病人身上同時出現，共同致病機轉皆與腫瘤分泌 TGF-α／EGF 刺激表皮增生有關。" },
        { head: "木紋 vs 口周腹股溝糜爛", body: "看到木紋（wood-grain）選肺癌（Erythema gyratum repens）；看到口周／腹股溝糜爛＋舌炎＋高血糖／體重減輕選升糖素瘤（NME）。" }
      ]
    },
    {
      layout: "figure_study",
      title: "Topic 06D｜副腫瘤臨床圖譜（二）：嗜中性球型與危及生命型",
      subtitle: "認識紫紅色潛行性邊緣潰瘍（PG）、出血性口腔炎（PNP）與惡性絨毛（Malignant down）",
      source_ref: "PPT p.47–48",
      fig_grid: true,
      figures: [
        {
          image: "lec_06_fig_47.jpg",
          caption: "==Sweet syndrome==：頭頸部與上軀幹突發多發壓痛、鮮紅色水腫性斑塊（有時看似水疱），若合併血球減少或黏膜潰瘍須高度警覺 AML。"
        },
        {
          image: "lec_06_fig_48.jpg",
          caption: "==壞疽性膿皮症（Pyoderma gangrenosum, PG）==：深部痛性潰瘍，最經典特徵是邊緣呈==紫羅蘭色且向內懸垂掏空（violaceous undermined borders）==；!!切忌輕易清創（debridement）以免 Pathergy 現象惡化!!。"
        },
        {
          image: "lec_06_fig_49.jpg",
          caption: "==副腫瘤性天皰瘡（Paraneoplastic pemphigus）==：上下唇與口腔黏膜極度嚴重、劇痛難治的出血性糜爛與黑褐色血痂，100% 關聯淋巴瘤／CLL，預後極差。"
        },
        {
          image: "lec_06_fig_50.jpg",
          caption: "==後天性絨毛過度生長症（Hypertrichosis lanuginosa acquisita）==：鼻尖、雙頰與下巴突然長出細長柔軟的胎毛狀絨毛（malignant down），高度預示肺、大腸或乳癌。"
        }
      ],
      panel_title: "危及生命與處置警訊",
      prose: "面對嗜中性球性皮膚病與危及生命的副腫瘤症候群，內科鑑別與處置陷阱極多：",
      bullets: [
        { head: "PG 絕不可當成感染猛開刀清創", body: "PG 因外觀潰瘍流膿常被誤診為壞死性筋膜炎而送去外科清創，但 PG 具有顯著的 ==Pathergy phenomenon（受創傷後病灶反而急速擴大）==，++首選治療是系統性類固醇或免疫調節劑++，而非反覆清創！" },
        { head: "PNP 的死亡主因", body: "副腫瘤性天皰瘡除了劇痛口腔炎，還常併發致命的@@阻塞性細支氣管炎（bronchiolitis obliterans）@@導致呼吸衰竭，需立即轉介專科與尋找潛在 NHL/CLL/Castleman 腫瘤。" }
      ]
    },
    {
      layout: "clinical_takeaways",
      title: "考前最後檢核與高頻記憶錨點",
      subtitle: "See the skin. Think systemically. Act early.",
      source_ref: "PPT p.50｜共筆重點整理",
      take_homes: [
        { head: "1. 血管與潰瘍位置雙軸", body: "舌紫＝中樞發紺；手冷斑駁＝末梢發紺。PAOD 見 elevation pallor ＋ dependent rubor（外踝／腳趾潰瘍，測 ABI）；靜脈疾病見倒置香檳腿、白萎縮與內踝潰瘍。血管攝影後藍趾＋切片 cholesterol clefts＝膽固醇栓塞。" },
        { head: "2. Livedo 必殺區分", body: "對稱閉合環、天冷出現保暖會退＝Livedo reticularis（良性）；不對稱破碎不完整環、保暖不退＝Livedo racemosa（病理性：APS、血管炎、栓塞）。" },
        { head: "3. 絕不可漏診的兩大內科急症", body: "==Calciphylaxis（ESRD＋劇痛紫斑→黑焦痂，敗血症一年死亡率 ≥ 50%）== 與 ==Paraneoplastic pemphigus（難治痛性出血口腔炎，NHL/CLL）==。" },
        { head: "4. 手背紅疹與指甲線索", body: "Gottron papules 在指關節「上」（DM）；ACLE 閃避指關節「間」（SLE）。Lovibond > 180°＝杵狀指；20 指黃厚慢＋淋巴水腫＋肺病＝黃甲症候群；Terry's nails＝肝硬化；Lindsay's half-and-half nails＝慢性腎病。" },
        { head: "5. 副腫瘤五大配對速背", body: "老年廣泛／黏膜 AN（胃癌）；Tripe palms（肺／胃）；Leser-Trélat（GI 腺癌）；Bazex（上呼吸消化道 SCC）；Acquired ichthyosis（Hodgkin）；EGR 木紋（肺癌）；NME（升糖素瘤）；Sweet/PG（AML/骨髓瘤）。" }
      ],
      mnemonic_title: "10 秒考前鑑別口訣卡",
      mnemonics: "• @@舌藍中樞、指冷末梢@@：氧不夠看舌頭，灌流差看指尖。\n• @@內靜脈、外動脈@@：內踝淺潰瘍找靜脈，外踝／趾頭找 PAOD 測 ABI。\n• @@狼瘡躲溝也躲節，皮肌專踩指關節@@：ACLE spares nasolabial fold & knuckles；DM Gottron sits on MCP/IP.\n• @@肝吃蜘蛛掌紅斑，腎怕鈣化黑焦痂，糖看黑棘黃瘤前脛斑@@。\n• @@木頭肺癌、糜爛升糖、牛肚胃肺、老人斑腸腺、耳朵喉癌、胎毛大腸肺乳@@。"
    }
  ],
  quizzes: [
    {
      year: "117-25",
      stem: "下列哪一種皮膚腫瘤伴隨症候群（Cutaneous paraneoplastic syndrome）的出現最常與升糖素瘤（Glucagonoma）有關？",
      options: [
        {
          label: "(A)",
          text: "Necrolytic migratory erythema (NME)",
          correct: true,
          explain: "==壞死性游走性紅斑（NME）==是胰臟 α 細胞升糖素瘤（glucagonoma）最具特異性的標誌（hallmark），好發於口周、腹股溝與摩擦處，呈現環狀／地圖狀糜爛結痂，常合併口角炎（angular cheilitis）、舌炎（glossitis）、體重減輕與新發糖尿病。"
        },
        {
          label: "(B)",
          text: "Malignant acanthosis nigricans",
          correct: false,
          explain: "惡性黑棘皮症（Malignant AN）好發於高齡突然發作且廣泛侵犯口腔等黏膜，最常相關的惡性腫瘤為==胃腺癌（約 60%）==等消化道惡性腫瘤，而非升糖素瘤。"
        },
        {
          label: "(C)",
          text: "Sign of Leser-Trélat",
          correct: false,
          explain: "Leser-Trélat sign 為短期內大量冒出且搔癢的脂漏性角化病（eruptive pruritic seborrheic keratoses），最常相關腫瘤為==胃腸道腺癌（GI adenocarcinoma）==與淋巴增生疾病。"
        },
        {
          label: "(D)",
          text: "Sweet syndrome",
          correct: false,
          explain: "Sweet syndrome（急性發熱性嗜中性球皮膚病）約 21% 與癌症相關，最常見為血液惡性腫瘤（尤其是==急性骨髓性白血病 AML==）。"
        },
        {
          label: "(E)",
          text: "Pyoderma gangrenosum",
          correct: false,
          explain: "壞疽性膿皮症（PG）約 4–20% 與惡性腫瘤相關，主要同樣為==血液系統惡性腫瘤（如 AML、多發性骨髓瘤 myeloma）==，另常伴發發炎性腸道疾病（IBD）。"
        }
      ],
      takeaway: "看到胰臟升糖素瘤（Glucagonoma）直接鎖定 ==Necrolytic migratory erythema（NME）==，經典部位是口周與腹股溝糜爛＋舌炎口角炎。"
    },
    {
      year: "117-26",
      stem: "皮肌炎（Dermatomyositis）與紅斑性狼瘡（Lupus erythematosus）的皮疹有時難以區分，但下列哪一種皮膚表現是皮肌炎（Dermatomyositis）特有，且通常位於掌指關節（MCP）或指間關節（IP）的伸側？",
      options: [
        {
          label: "(A)",
          text: "Malar rash",
          correct: false,
          explain: "蝴蝶斑（Malar rash）為局部急性皮膚型紅斑性狼瘡（localized ACLE）的典型表現，分佈於雙頰與鼻樑且特徵性地避開鼻唇溝。"
        },
        {
          label: "(B)",
          text: "Discoid rash",
          correct: false,
          explain: "盤狀紅斑（Discoid rash / DLE）屬於慢性皮膚型紅斑性狼瘡（CCLE），常見於臉部、頭皮與耳朵，呈邊緣色素沉澱、鱗屑、毛囊角質栓塞與中央萎縮性疤痕。"
        },
        {
          label: "(C)",
          text: "Gottron papules",
          correct: true,
          explain: "==Gottron papules== 為皮肌炎具診斷特異性（pathognomonic）且屬於 Sontheimer 主要診斷標準之表徵，分佈於==掌指關節（MCP）及近／遠端指間關節（PIP/DIP）的伸側骨突處==。相反地，SLE 的泛發性 ACLE 手背皮疹會避開關節（knuckle sparing）而分佈於指節之間的皮膚。"
        },
        {
          label: "(D)",
          text: "Livedo reticularis",
          correct: false,
          explain: "網狀青斑（Livedo reticularis）為紫羅蘭色網狀血管紋路，可見於生理性受寒、SLE、血管炎或發紺等，並非皮肌炎特有之指關節伸側丘疹。"
        },
        {
          label: "(E)",
          text: "Periungual telangiectasia",
          correct: false,
          explain: "甲周微血管擴張（Periungual telangiectasia）雖常見於皮肌炎，但同樣普遍見於 SLE、系統性硬化症（SSc）等結締組織疾病，因此並非皮肌炎所特有。"
        }
      ],
      takeaway: "手背紅疹「==上關節（MCP/IP 伸側）＝皮肌炎 Gottron papules；避開關節（指節間）＝紅斑性狼瘡 ACLE==」，兩者絕不可搞混。"
    },
    {
      year: "117-27",
      stem: "關於 Calciphylaxis 的敘述，下列何者正確？",
      options: [
        {
          label: "(A)",
          text: "常見於甲狀腺功能低下的患者",
          correct: false,
          explain: "Calciphylaxis（鈣化性小動脈病）最常見於==末期腎臟病（ESRD）接受血液／腹膜透析的病人==（常伴次發性副甲狀腺功能亢進，而非甲狀腺功能低下）。"
        },
        {
          label: "(B)",
          text: "是一種良性的皮膚鈣化沈積，通常無痛且會自行痊癒",
          correct: false,
          explain: "Calciphylaxis 絕非良性！它是伴隨==極度劇烈疼痛的致命急症，一年死亡率高達 50% 以上==，主要死因為繼發性敗血症（sepsis）。"
        },
        {
          label: "(C)",
          text: "臨床表現初期為網狀青斑（Livedo reticularis）或紫色斑駁，後期進展為黑色焦痂（Necrotic eschars）",
          correct: true,
          explain: "正確！疾病初期因皮下小動脈鈣化與痙攣灌注不足，出現劇痛性硬結、紫羅蘭色斑駁（violaceous mottling）或網狀青斑；當管腔完全血栓阻塞後，會迅速缺血壞死形成深部潰瘍與==黑色壞死焦痂（necrotic eschars）==。"
        },
        {
          label: "(D)",
          text: "主要發生在頭頸部及上肢末端",
          correct: false,
          explain: "病灶主要好發於==下肢（小腿、大腿）以及脂肪豐富區域（如腹部、臀部）==，較少單獨發生於頭頸部。"
        },
        {
          label: "(E)",
          text: "與鈣磷代謝平衡無關，主要是病毒感染造成",
          correct: false,
          explain: "核心致病機轉正是 ESRD 中==鈣與磷恆定調控失衡（高血磷、高鈣磷乘積、PTH 過高）==導致血管壁中層鈣化與內膜纖維化血栓，與病毒感染無關。"
        }
      ],
      takeaway: "ESRD 透析病患出現下肢「==劇痛紫色斑駁 → 黑色壞死焦痂==」＝ ==Calciphylaxis（內科急症，一年死亡率 ≥ 50%）==。"
    },
    {
      year: "117-28",
      stem: "下列配對，何者為非？",
      options: [
        {
          label: "(A)",
          text: "Dermatofibroma: dimple / retraction sign",
          correct: false,
          explain: "配對正確。皮膚纖維瘤（Dermatofibroma）為良性真皮纖維組織細胞增生，從兩側向內擠壓時，中央會因真皮膠原纖維向下牽扯而凹陷，稱為 ==dimple sign（酒窩徵象）或 Fitzpatrick sign==。"
        },
        {
          label: "(B)",
          text: "Eruptive seborrheic keratosis : Leser-Trélat sign，最常與肺腺癌相關",
          correct: true,
          explain: "本選項敘述錯誤（故為本題應選之「非」）。短期內突然大量出現且搔癢的脂漏性角化病確實稱為 ==Leser-Trélat sign==，但最常相關的內臟惡性腫瘤為==腸胃道腺癌（gastrointestinal adenocarcinoma，特別是胃癌與大腸癌）==，而非肺腺癌。"
        },
        {
          label: "(C)",
          text: "Melanoma: parallel ridge pattern",
          correct: false,
          explain: "配對正確。發生於手掌或腳底（肢端）的黑色素瘤（ALM）在皮膚鏡下最典型的惡性特徵為 ==parallel ridge pattern（平行脊狀型態）==；相對地，良性肢端痣多沿著較細的皮溝分佈，稱為 parallel furrow pattern。"
        },
        {
          label: "(D)",
          text: "Dysplastic nevus: signature pattern",
          correct: false,
          explain: "配對正確。多發性非典型痣（dysplastic nevi）患者身上的痣往往呈現一致的個人特定皮膚鏡形態，稱為 ==signature pattern==，臨床藉此配合醜小鴨徵象（ugly duckling sign）篩檢異常病灶。"
        },
        {
          label: "(E)",
          text: "以上配對均正確",
          correct: false,
          explain: "因選項 (B) 將 Leser-Trélat sign 對應腫瘤誤寫為肺腺癌，故本項不正確。"
        }
      ],
      takeaway: "==Leser-Trélat sign==（突發搔癢多發脂漏性角化病）最常關聯==腸胃道腺癌（GI adenocarcinoma）==；另外順便複習肢端黑色素瘤看皮「脊」（parallel ridge）。"
    },
    {
      year: "116-12（舊老師供參）",
      stem: "Which of the following is \"not\" the common skin manifestation in hepatic disease?",
      options: [
        {
          label: "(A)",
          text: "Pruritus",
          correct: false,
          explain: "膽汁鬱積性搔癢（Cholestatic pruritus）是肝膽疾病（如 PBC、PSC、膽道阻塞）極常見且難治的皮膚症狀，通常四肢最嚴重。"
        },
        {
          label: "(B)",
          text: "Spider angioma",
          correct: false,
          explain: "蜘蛛斑（Spider angioma）常見於肝硬化，好發臉、頸與上胸部，與雌激素代謝下降及血中 VEGF、bFGF 升高有關。"
        },
        {
          label: "(C)",
          text: "Porphyria cutanea tarda",
          correct: false,
          explain: "緩發性皮膚病變紫質症（PCT）因肝臟 UROD 酵素缺乏引起，常與酒精性肝病、C 型肝炎（HCV）及肝臟鐵質沉積高度相關。"
        },
        {
          label: "(D)",
          text: "Acquired perforating dermatosis",
          correct: true,
          explain: "本題應選 (D)。==後天性穿透性皮膚病（Acquired perforating dermatosis, APD）==主要是==末期腎臟病（ESRD，尤其透析患者）與糖尿病==的典型相關皮膚病變，並非肝臟疾病的常見表現。"
        },
        {
          label: "(E)",
          text: "Terry's nail",
          correct: false,
          explain: "Terry's nail（指甲近端 80% 呈毛玻璃狀泛白、僅遠端保留 1–2 mm 粉紅帶）高度與肝硬化相關（約見於 80% 肝硬化患者）。"
        }
      ],
      takeaway: "系統疾病歸類必記：==Acquired perforating dermatosis ＝ 腎臟（ESRD）＋ 糖尿病==；==Terry's nail ＝ 肝硬化==；==Lindsay's half-and-half nail ＝ CKD==。"
    },
    {
      year: "116-14 / 110（舊老師供參）",
      stem: "Which of the following is the \"incorrect\" statement regarding xanthoma?（應選兩項）",
      options: [
        {
          label: "(A)",
          text: "Xanthoma is often associated with hyperlipidemia.",
          correct: false,
          explain: "敘述正確。黃瘤（Xanthoma）大多反映血脂異常或脂蛋白代謝障礙（部分平面型或眼瞼黃斑瘤也可出現於正常血脂者）。"
        },
        {
          label: "(B)",
          text: "Xanthelasma often occurs in eyelids.",
          correct: false,
          explain: "敘述正確。眼瞼黃斑瘤（Xanthelasma palpebrarum）是最常見的黃瘤亞型，典型對稱出現於上下眼瞼內眥處。"
        },
        {
          label: "(C)",
          text: "Eruptive xanthoma often occurs in patients with cholestasis or diabetes.",
          correct: false,
          explain: "敘述正確。突發性黃瘤（Eruptive xanthoma）常見於控制不良之糖尿病合併嚴重高三酸甘油酯血症（TG > 1000 mg/dL），亦可見於部分膽汁鬱積或脂蛋白代謝異常患者。"
        },
        {
          label: "(D)",
          text: "Planar xanthoma is associated with liver diseases.",
          correct: false,
          explain: "敘述正確。扁平黃瘤（Planar xanthoma，尤其手掌紋掌皺褶黃瘤 palmar crease xanthoma）常與膽汁鬱積性肝病（如 PBC）或多發性骨髓瘤等單株免疫球蛋白異常相關。"
        },
        {
          label: "(E)",
          text: "Xanthelasma often presents as severe itching yellow plaques.",
          correct: true,
          explain: "敘述錯誤（應選）。==眼瞼黃斑瘤（Xanthelasma）通常完全無痛且不癢（asymptomatic）==，患者就醫多為美觀考量，不會有劇烈搔癢。"
        },
        {
          label: "(F)",
          text: "Lesions are consisted of abnormal lipid deposition and foam cells.",
          correct: false,
          explain: "敘述正確。所有黃瘤的組織病理共同特徵皆為真皮內吞噬脂質的巨噬細胞，即泡沫細胞（foam cells / Touton giant cells）聚集。"
        },
        {
          label: "(G)",
          text: "Xanthelasma most commonly occurs in forearms.",
          correct: true,
          explain: "敘述錯誤（應選）。Xanthelasma 專指發生於==眼瞼（eyelids）==的黃瘤，而非前臂（forearms）。"
        },
        {
          label: "(H)",
          text: "Tendinous xanthoma most commonly occurs in tendon.",
          correct: false,
          explain: "敘述正確。肌腱黃瘤（Tendinous xanthoma）好發於阿基里斯腱與手背伸肌腱，高度提示家族性高膽固醇血症。"
        }
      ],
      takeaway: "Xanthelasma 專長在==眼瞼==、且==無痛無癢（不會劇癢）==；若要找與糖尿病／高三酸甘油酯相關則選 ==Eruptive xanthoma==。"
    },
    {
      year: "116–107 合併題（舊老師供參）",
      stem: "Which of the following is \"not\" the common skin manifestation in patients with porphyria cutanea tarda (PCT)?（應選五項）",
      options: [
        {
          label: "(A)",
          text: "Blisters",
          correct: false,
          explain: "屬於 PCT 常見表現：日光曝露部位（尤其手背與前臂）易因輕微摩擦產生水疱（vesicles / bullae）。"
        },
        {
          label: "(B)",
          text: "Erosions",
          correct: false,
          explain: "屬於 PCT 常見表現：水疱破裂後因皮膚脆弱形成糜爛（erosions），癒合常留下粟丘疹（milia）與萎縮疤痕。"
        },
        {
          label: "(C)",
          text: "Photosensitivity",
          correct: false,
          explain: "屬於 PCT 常見表現：紫質沉積於皮膚吸收 400 nm 左右 Soret 波段藍紫光後產生活性氧造成光敏感皮膚脆弱。"
        },
        {
          label: "(D)",
          text: "Hairless",
          correct: true,
          explain: "非 PCT 表現（應選）。==PCT 會出現多毛症（hypertrichosis），特別是在雙頰顴骨與顳部（malar/temporal）長出細毛，而非無毛（hairless）==。"
        },
        {
          label: "(E)",
          text: "Mucinosis",
          correct: true,
          explain: "非 PCT 表現（應選）。皮膚黏液沉積症（Mucinosis）主要與甲狀腺疾病（如 Graves 脛前黏液水腫）或腫脹性紅斑狼瘡相關，與 PCT 無關。"
        },
        {
          label: "(F)",
          text: "Sclerodermoid change",
          correct: false,
          explain: "屬於 PCT 表現：慢性患者可於頭頸、前胸甚至防曬部位出現硬皮樣皮膚硬化變化（sclerodermoid plaques）。"
        },
        {
          label: "(G)",
          text: "Hyperpigmentation",
          correct: false,
          explain: "屬於 PCT 表現：日曬部位常見瀰漫性或如肝斑（melasma-like）的色素沉著。"
        },
        {
          label: "(H)",
          text: "Hypopigmentation",
          correct: false,
          explain: "屬於 PCT 表現：水疱糜爛癒合後的萎縮疤痕處常伴隨色素減退。"
        },
        {
          label: "(I)",
          text: "Hypertrichosis",
          correct: false,
          explain: "屬於 PCT 經典表現（尤其顴骨與眼周顳部多毛）。"
        },
        {
          label: "(J)",
          text: "Hyperkeratosis",
          correct: true,
          explain: "非 PCT 常見典型表徵（應選，依舊老師題庫標準答案）。"
        },
        {
          label: "(K)",
          text: "Eczema",
          correct: true,
          explain: "非 PCT 常見典型表徵（應選，PCT 主為水疱、糜爛與疤痕粟丘疹，而非濕疹）。"
        },
        {
          label: "(L)",
          text: "Keloid",
          correct: true,
          explain: "非 PCT 表現（應選）。蟹足腫為創傷後膠原過度增生之產物，與 PCT 無關。"
        }
      ],
      takeaway: "記憶 PCT 四大皮膚關鍵字：==日照手背水疱糜爛＋粟丘疹（milia）、顴骨多毛（hypertrichosis，非無毛！）、色素變化、硬皮樣變（sclerodermoid）==。"
    },
    {
      year: "115–108 合併題（舊老師供參）",
      stem: "Which of the following is the \"incorrect\" statement regarding porphyria cutanea tarda?（應選四項）",
      options: [
        {
          label: "(A)",
          text: "Porphyria cutanea tarda can be acquired or inherited.",
          correct: false,
          explain: "敘述正確。約 80% 為偶發／後天型（Type I，僅肝臟酵素缺乏），約 20% 為體染色體顯性遺傳型（Type II，全身細胞皆缺乏 UROD）。"
        },
        {
          label: "(B)",
          text: "Porphyria cutanea tarda is the most common form of porphyria.",
          correct: false,
          explain: "敘述正確。PCT 是人類最常見的紫質症（porphyria）。"
        },
        {
          label: "(C)",
          text: "Contraceptive agent is one of the predisposing factors.",
          correct: false,
          explain: "敘述正確。口服避孕藥中的雌激素（estrogens）是誘發 PCT 的經典因子之一。"
        },
        {
          label: "(D)",
          text: "Alcohol can provoke PCT in exposed individuals.",
          correct: false,
          explain: "敘述正確。酒精會抑制 UROD 並增加肝臟鐵吸收與 ALA synthase 活性，進而誘發發病。"
        },
        {
          label: "(E)",
          text: "Alcohol is one of the predisposing factors.",
          correct: false,
          explain: "敘述正確。長期飲酒是 PCT 最常見的誘發因子之一。"
        },
        {
          label: "(F)",
          text: "Phlebotomy can be used to treat porphyria cutanea tarda.",
          correct: false,
          explain: "敘述正確。++放血術（Phlebotomy）可有效排鐵並使病情長期緩解，是 PCT 的標準第一線治療++。"
        },
        {
          label: "(G)",
          text: "A lot of neutrophils can be seen in skin biopsy of patients with porphyria cutanea tarda.",
          correct: true,
          explain: "敘述錯誤（應選）。PCT 水疱切片下為==極少或無發炎細胞浸潤的表皮下水疱（cell-poor / pauci-inflammatory subepidermal blister）==，伴有真皮乳頭節狀突起（festooning），不會見到大量嗜中性球。"
        },
        {
          label: "(H)",
          text: "Hexachlorobenzene can provoke PCT in exposed individuals.",
          correct: false,
          explain: "敘述正確。歷史上 1950 年代土耳其曾因小麥種子摻入殺菌劑六氯苯（Hexachlorobenzene）引發大規模 PCT 流行。"
        },
        {
          label: "(I)",
          text: "Chloroquine is the first line treatment of porphyria cutanea tarda.",
          correct: true,
          explain: "敘述錯誤（應選）。依舊老師講義設定，==放血（Phlebotomy）才是第一線治療==；Chloroquine 屬於無法耐受放血（如貧血）或放血無效時之二線／替代用藥。"
        },
        {
          label: "(J)",
          text: "Low dose chloroquine is the first line treatment of porphyria cutanea tarda.",
          correct: true,
          explain: "敘述錯誤（應選）。雖然使用 chloroquine 治療 PCT 時確實「必須用低劑量」，但在本合併考題架構中其並非首選第一線（應先試 phlebotomy，無效或禁忌時再用 low-dose chloroquine）。"
        },
        {
          label: "(K)",
          text: "High dose chloroquine is the first line treatment of porphyria cutanea tarda.",
          correct: true,
          explain: "敘述錯誤（應選）。!!高劑量 chloroquine 絕對禁忌!!：它會使肝臟儲存的紫質在短時間內大量釋出並造成急性肝細胞壞死與嚴重肝毒性！"
        }
      ],
      takeaway: "PCT 舊題三大必考陷阱：① 切片是==無發炎細胞（cell-poor）表皮下水疱==；② 治療首選 ==Phlebotomy（放血）==；③ Chloroquine 僅能用==低劑量==作為替代，!!高劑量會引發急性肝毒性!!。"
    },
    {
      year: "115-67 / 114-27 / 113-1 / 112-50 / 107–111（舊老師供參）",
      stem: "Which enzyme deficiency occurred in porphyria cutanea tarda?",
      options: [
        {
          label: "(A)",
          text: "Urogen III synthase",
          correct: false,
          explain: "Uroporphyrinogen III synthase 缺乏造成的是先天性紅血球生成性紫質症（Congenital erythropoietic porphyria, CEP / Gunther disease），症狀極度嚴重且自幼發病。"
        },
        {
          label: "(B)",
          text: "Urogen decarboxylase",
          correct: true,
          explain: "正解！PCT 是由於血基質（heme）生合成途徑中的第五個酵素 ==Uroporphyrinogen III decarboxylase（UROD）== 活性下降所致。"
        },
        {
          label: "(C)",
          text: "ALA synthase",
          correct: false,
          explain: "ALAS2 缺乏會導致 X-linked sideroblastic anemia，而 X-linked protoporphyria 則是由 ALAS2 功能增強突變（gain-of-function）引起。"
        },
        {
          label: "(D)",
          text: "Ferrochelatase",
          correct: false,
          explain: "Ferrochelatase 缺乏造成的是紅血球生成性原紫質症（Erythropoietic protoporphyria, EPP），兒童期日曬後立即產生劇痛燒灼感，而非手背大水疱。"
        },
        {
          label: "(E)",
          text: "Aminotransferase",
          correct: false,
          explain: "與紫質症血基質代謝缺乏無關。"
        }
      ],
      takeaway: "連續考了八屆的酵素單選題：==PCT ＝ Uroporphyrinogen decarboxylase（UROD）缺乏==。"
    },
    {
      year: "115-75 / 108–111（舊老師供參）",
      stem: "Which type of xanthoma is more likely to associate with diabetes?",
      options: [
        {
          label: "(A)",
          text: "Eruptive xanthoma",
          correct: true,
          explain: "正解！控制不佳的糖尿病導致胰島素缺乏、脂蛋白脂酶（LPL）活性下降，使血中三酸甘油酯急速飆升（常 > 1000 mg/dL），進而在臀部與四肢伸側突然爆出大量黃橘色小丘疹，即 ==Eruptive xanthoma（突發性黃瘤）==。"
        },
        {
          label: "(B)",
          text: "Tuberous xanthoma",
          correct: false,
          explain: "結節性黃瘤主要見於家族性異常脂蛋白血症（Type III hyperlipoproteinemia）或嚴重高膽固醇血症。"
        },
        {
          label: "(C)",
          text: "Tendinous xanthoma",
          correct: false,
          explain: "肌腱黃瘤典型與家族性高膽固醇血症（Type IIa）相關，見於阿基里斯腱與伸肌腱。"
        },
        {
          label: "(D)",
          text: "Planar xanthoma",
          correct: false,
          explain: "扁平黃瘤最常與膽汁鬱積性肝病（PBC）或多發性骨髓瘤／單株球蛋白血症相關。"
        },
        {
          label: "(E)",
          text: "Xanthelasma",
          correct: false,
          explain: "眼瞼黃斑瘤半數病人血脂正常，其餘多為高膽固醇（LDL）相關，並非糖尿病最典型黃瘤。"
        }
      ],
      takeaway: "==糖尿病 ＋ 高三酸甘油酯（> 1000 mg/dL）＋ 急性胰臟炎風險 ＝ Eruptive xanthoma（突發性黃瘤）==。"
    },
    {
      year: "113-3 / 108s–109（舊老師供參）",
      stem: "Which of the following is the common finding of porphyria cutanea tarda?（應選三項）",
      options: [
        {
          label: "(A)",
          text: "Skin biopsy shows subepidermal blisters with eosinophils",
          correct: false,
          explain: "有大量嗜酸性球的表皮下水疱常見於類天疱瘡（Bullous pemphigoid），非 PCT。"
        },
        {
          label: "(B)",
          text: "Skin biopsy shows subepidermal blisters with neutrophils",
          correct: false,
          explain: "有大量嗜中性球的表皮下水疱常見於泡疹樣皮膚炎（DH）或線狀 IgA 水疱病，非 PCT；PCT 切片幾乎無發炎細胞（cell-poor）。"
        },
        {
          label: "(C)",
          text: "Skin biopsy shows suprabasal blisters without inflammatory cells",
          correct: false,
          explain: "PCT 的裂隙位於表皮下（subepidermal / lamina lucida），而非表皮基底上（suprabasal，那是尋常型天疱瘡 PV）。"
        },
        {
          label: "(D)",
          text: "Skin biopsy shows subcorneal blister with few inflammatory cells",
          correct: false,
          explain: "角質層下水疱（subcorneal）常見於落葉型天疱瘡（PF）或膿疱病，非 PCT。"
        },
        {
          label: "(E)",
          text: "Skin biopsy shows PAS (+) hyaline material around vessel wall.",
          correct: true,
          explain: "正解之一！PCT 皮膚切片真皮上層血管壁周圍與真皮表皮交界處可見 ==PAS 陽性（耐澱粉酶）均質透明物質（hyaline material）沉積==。"
        },
        {
          label: "(F)",
          text: "Decreased serum iron.",
          correct: false,
          explain: "剛好相反，PCT 患者常合併肝臟鐵負荷過重，故血清鐵是上升而非下降。"
        },
        {
          label: "(G)",
          text: "Increased serum iron.",
          correct: true,
          explain: "正解之一！約多數 PCT 患者伴隨==血清鐵（serum iron）與鐵蛋白（ferritin）升高==，這也是為何放血治療有效的原因。"
        },
        {
          label: "(H)",
          text: "Decreased ferritin level.",
          correct: false,
          explain: "PCT 患者的 ferritin 通常是上升或正常偏高，而非下降。"
        },
        {
          label: "(I)",
          text: "Green urine under Wood's lamp.",
          correct: false,
          explain: "尿液在 Wood's lamp 紫光照射下不會呈綠色，而是呈現粉紅／珊瑚紅螢光。"
        },
        {
          label: "(J)",
          text: "Dark red urine under Wood's lamp.",
          correct: false,
          explain: "依舊老師命題標準答案，Wood's lamp 下尿液表現被定義為「粉紅／珊瑚紅（pink-red / coral-red）螢光」而非單純肉眼暗紅（dark red）；故舊題庫正解未選 (J) 而選 E、G、K。"
        },
        {
          label: "(K)",
          text: "Contraceptive agent is one of the predisposing factors.",
          correct: true,
          explain: "正解之一！口服避孕藥（雌激素）、酒精、HCV 與鐵過載皆為 PCT 經典誘發因子。"
        },
        {
          label: "(L)",
          text: "Phlebotomy cannot be used to treat porphyria cutanea tarda.",
          correct: false,
          explain: "剛好相反，放血術（Phlebotomy）就是 PCT 最有效且標準的第一線療法。"
        }
      ],
      takeaway: "PCT 實驗室與病理三寶：==血管壁周圍 PAS 陽性透明物質、血清鐵／ferritin 升高、避孕藥與酒精誘發==（Wood's lamp 下尿呈粉紅／珊瑚紅螢光）。"
    },
    {
      year: "112-49 / 111（舊老師供參）",
      stem: "Which of the following disease belongs to non-acute porphyria?",
      options: [
        {
          label: "(A)",
          text: "Acute intermittent porphyria",
          correct: false,
          explain: "急性間歇性紫質症（AIP）屬於「急性肝性紫質症（acute porphyria）」，以腹痛與神經精神症狀發作為主，無皮膚水疱。"
        },
        {
          label: "(B)",
          text: "Variegate porphyria",
          correct: false,
          explain: "混雜型紫質症（VP）同時可出現急性神經內臟發作與皮膚病變，分類上屬於「急性紫質症（acute porphyria）」。"
        },
        {
          label: "(C)",
          text: "Porphyria cutanea tarda",
          correct: true,
          explain: "正解！==PCT 屬於非急性／純皮膚型紫質症（non-acute / cutaneous porphyria）==，不會引起急性腹痛或急性神經危象。"
        },
        {
          label: "(D)",
          text: "Aminolevulinic acid dehydratase deficiency porphyria",
          correct: false,
          explain: "ALAD 缺乏型紫質症（ADP / Doss porphyria）屬於極罕見的急性肝性紫質症。"
        },
        {
          label: "(E)",
          text: "Hereditary coproporphyria",
          correct: false,
          explain: "遺傳性糞紫質症（HCP）同樣屬於急性紫質症（acute porphyria）。"
        }
      ],
      takeaway: "急性紫質症只有四種（==AIP, VP, HCP, ADP==）；==PCT（與 EPP、CEP）屬於非急性／皮膚型紫質症==，不會急性腹痛。"
    },
    {
      year: "109（舊老師供參）",
      stem: "Which kind of skin lesion occurs in both \"sun-exposed\" and \"sun-protected\" area in patients with porphyria cutanea tarda?",
      options: [
        {
          label: "(A)",
          text: "Blister",
          correct: false,
          explain: "水疱主要發生於日光曝露處（如手背與前臂）。"
        },
        {
          label: "(B)",
          text: "Erosion",
          correct: false,
          explain: "皮膚脆弱與糜爛主要發生於日光曝露與摩擦處。"
        },
        {
          label: "(C)",
          text: "Hyperpigmentation",
          correct: false,
          explain: "色素沉澱主要見於臉部、頸部等日照區域。"
        },
        {
          label: "(D)",
          text: "Sclerodermoid change",
          correct: true,
          explain: "正解！==硬皮樣皮膚變化（Sclerodermoid change）==在 PCT 患者身上較為特殊，不論是否照射到陽光（日曬處或衣褲遮蔽之 sun-protected 軀幹部位）皆可能發生硬化性斑塊。"
        },
        {
          label: "(E)",
          text: "Hypopigmentation",
          correct: false,
          explain: "色素減退多繼發於日曬處水疱糜爛癒合後之疤痕。"
        }
      ],
      takeaway: "PCT 的水疱、糜爛與色素沉著都在日曬部位，唯有 ==Sclerodermoid change（硬皮樣變化）可同時出現在防曬遮蔽區與日曬區==。"
    }
  ]
};
