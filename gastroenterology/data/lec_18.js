window.GI_LECTURES = window.GI_LECTURES || {};

window.GI_LECTURES["18"] = {
  meta: {
    id: "18",
    code: "20261020-1",
    title: "Introduction to GI Diagnosis",
    short_title: "GI 影像診斷導論",
    teacher: "邱乃祈（柳建安代課）",
    category: 5,
    cat_label: "類別五｜影像診斷學",
    difficulty: 2,
    recommended_years: "112–118（超級考古・9 題反覆重出）",
    exam_trend: "本單元為 ==超級考古==！自 112 級起由邱乃祈醫師命題，今年（118）由柳建安醫師代課，講義內容與歷屆相同。\n- 歷屆共 9 題考古反覆原題重出，今年老師於課堂最後直接給出 2 題題庫（{{prof:急性腸缺血}}與 {{prof:Double wall sign}}），並明示會從中出題。\n- 往年簡答幾乎全選 D（包含 All correct），但老師提醒助教可能將問法改為「何者錯誤」或「以上皆非」，作答務必看清選項！"
  },
  sections: [
    {
      layout: "editorial_lead",
      title: "消化道影像診斷學導論（Introduction to GI Diagnosis）",
      subtitle: "零基礎看懂 X 光（KUB）、雙重對比鋇劑檢查、CT 與血管攝影的核心徵象",
      source_ref: "講義 p.1–39 ｜ 共筆 p.1–28",
      paragraphs: [
        "本單元是消化學影像診斷的第一堂總論課，從最基礎的 @@腹部常規 X 光（KUB）@@、日漸式微但觀念經典的 @@雙重對比鋇劑攝影（Double-contrast study）@@，一路涵蓋到臨床急症判讀最關鍵的 @@電腦斷層（CT）@@ 與 @@血管攝影（Angiography）@@。",
        "零基礎同學不用死背艱深解剖細節，只要牢記「黑白密度邏輯（空氣黑、顯影劑與鈣化白）」以及本單元 7 大高頻考點，就能在考場輕鬆拿滿分。"
      ],
      bullets: [
        {
          head: "基礎造影邏輯",
          body: "區分 @@六大影像工具@@ 優缺點，並記住雙重對比檢查原理為 {{past:Air + barium}}。"
        },
        {
          head: "急症 X 光判讀",
          body: "認出腸腔外自由空氣所形成的 {{past:Double wall sign}}，代表緊急腸胃道穿孔。"
        },
        {
          head: "解剖與數值比較",
          body: "掌握大腸 @@腹膜內 vs 後腹腔@@ 分段，以及空腸（Jejunum）比迴腸（Ileum）粗、厚、皺摺多。"
        },
        {
          head: "腫瘤與血管急症",
          body: "記住胃息肉大小與惡性風險、大腸癌 {{prof:Apple core sign}}，以及腸缺血 {{past:Target sign}}。"
        }
      ],
      exam_focus: "1. 雙重對比成分：{{past:Air + barium}}（114、112 考過），且為近年 {{past:使用率下降的檢查}}（115 考過）。\n2. 腹膜內大腸：{{past:Transverse colon}} 與 {{prof:Sigmoid colon}}（升、降、直腸皆在後腹腔；117、116、115、114、112 連年必考）。\n3. Double wall sign：對應 {{past:Intraluminal air}}、{{past:Intraperitoneal free air}}、{{past:Hallow organ perforation}}（118 題庫必看！）。\n4. 小腸參數比較：空腸在皺摺密度、厚度、管徑皆大於迴腸（117、115、114、112 考過）。\n5. 胃息肉惡性風險：{{past:>2cm 達 25% 惡性}}、{{past:<1cm 僅 1% 惡性}}（常出相反敘述當錯誤選項！）。\n6. 急性腸缺血 CT：{{past:Double halo sign}}、{{past:Target sign}}、{{past:SMA or SMV thrombosis}}、{{past:Pneumatosis intestinalis}}；排除 {{past:Pneumobilia}}（118 題庫必看！）。",
      skip_scope: "1. 胃癌合併淋巴結轉移 Zones 1–16（老師未特別要求背誦細部影像定位）。\n2. 早期胃癌分型（講義註記「應該不考」，今年僅建議稍微認識外觀即可）。\n3. 大腸癌 CT 分期（課堂跳過）。\n4. 消化道出血血管攝影細論（下堂課會專章講授）。",
      study_route: "1. 先讀 p.3 造影技術趨勢與 p.4–5 KUB 急症（Double wall sign）。\n2. 再讀 p.6–10 雙重對比原理、小腸數值與大腸腹膜位置表（秒拿 3 題考古！）。\n3. 接著瀏覽 p.11–20 食道／胃／結腸的經典影像徵象（Hampton's line、Mexican hat、Apple core）。\n4. 最後鎖定 p.21–22 急性腸缺血 CT 與 Angiography，完成 p.23 總複習後直接刷完 9 題考古題！"
    },
    {
      layout: "comparison_table",
      title: "六大 GI 造影技術與使用趨勢",
      subtitle: "理解各種工具的強弱項與為何雙重對比檢查日漸式微",
      source_ref: "講義 p.2 ｜ 共筆 p.3",
      headers: ["造影技術", "影像原理／主要用途", "臨床優點", "限制／使用趨勢"],
      rows: [
        [
          "@@Plain abdomen (KUB)@@\n腹部常規攝影",
          "涵蓋腎臟、輸尿管與膀胱（KUB）；觀察不透明度（opacity）與密度（density）差異",
          "快速、便宜、第一線急症篩檢（腸阻塞、穿孔游離空氣）",
          "解析度較低，不易單獨確診實質臟器腫塊"
        ],
        [
          "@@Barium study@@\n鋇劑檢查（雙重對比）",
          "以 {{past:Air + barium}} 觀察腸胃道內腔、黏膜皺摺與蠕動功能",
          "能清楚勾勒黏膜表面細部構造與狹窄範圍",
          "{{past:使用率下降}}！近年漸被內視鏡（Endoscopy）、CT、MRI 取代（但仍為本堂核心）"
        ],
        [
          "@@Ultrasound (US)@@\n超音波掃描",
          "即時聲波成像，評估肝膽胰脾與腹水",
          "方便、即時、@@無輻射@@，適合孕婦與兒童",
          "高度依賴操作者技巧與經驗"
        ],
        [
          "@@CT@@\n電腦斷層掃描",
          "橫斷面與重組影像（如低劑量 CT 用於肺癌篩檢）",
          "清楚分析立體解剖構造、掃描速度極快",
          "具輻射劑量；使用率持續上升"
        ],
        [
          "@@MRI@@\n磁振造影",
          "軟組織高對比成像，用於肝臟、腎臟、膀胱與後腹腔",
          "軟組織解析度極佳、無游離輻射",
          "檢查時間較長；骨盆與肝膽使用率上升"
        ],
        [
          "@@Angiography@@\n血管攝影",
          "導管注射顯影劑直接檢視血管異常",
          "診斷同時能@@即時介入止血或治療@@（下堂課詳談）",
          "具侵略性（invasive），多留待介入治療或特定情況使用"
        ]
      ],
      footer: {
        kind: "exam",
        title: "考古提醒（115-11）",
        body: "臨床上 CT、MRI 與 Endoscopy 的使用率皆持續上升；唯一明顯式微、使用率下降的是 {{past:Double contrast images}}（雙重對比鋇劑攝影）。"
      }
    },
    {
      layout: "narrative_figure",
      title: "Plain Abdomen (KUB)：六大判讀目標與常見表現",
      subtitle: "X 光基本口訣：越黑（radiolucent）密度越低（如空氣）；越白（radiopaque）密度越高（如骨頭、鈣化、軟組織）",
      source_ref: "講義 p.3–4, p.6 ｜ 共筆 p.4–5",
      prose: "一張 KUB 照片會標示 @@L@@（病人左側）與放射師代號數字。臨床判讀固定檢查六大項目：\n1. @@Dilated loops of bowel@@：腸子脹氣擴大。\n2. {{prof:Gas outside the lumen}}：腸腔外的自由空氣，屬急症（腸穿孔、腹膜炎）。\n3. @@Ascites@@：腹水（年輕女性月經期有時可見少量生理性腹水；病理性見於肝硬化或缺血，分 exudate / transudate）。\n4. @@Abdominal calcification@@：腹部鈣化（局部密度增加須懷疑腫瘤或結石）。\n5. @@Abdominal and pelvic mass@@：腹部或骨盆腔腫塊。\n6. @@Liver and spleen size@@：評估肝臟與脾臟是否腫大。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_1.jpg",
          caption: "87 歲男性，腹股溝疼痛一天。X 光可見明顯 @@腸脹氣（dilated bowel loops）@@，左側鼠蹊部可見不正常透光空氣影（radiolucency），懷疑 @@腹股溝疝氣（inguinal hernia）@@ 造成腸阻塞。右上腹圓形亮影標示為膽結石；看脊椎厚度亦可推測高齡骨質變化。"
        },
        {
          image: "lec_18_fig_3.jpg",
          caption: "40 歲女性，經血過多（menorrhagia）。骨盆腔呈現大片@@高密度白色軟組織影@@（紅圈處），將原本應位於骨盆腔的腸道向上頂開，懷疑為大型@@子宮肌瘤（uterus myoma）@@。生育年齡女性若需進一步確診並避免輻射，優先考慮 @@Pelvic MRI@@。"
        }
      ]
    },
    {
      layout: "figure_study",
      title: "急症核心：腸腔外空氣與 Double Wall Sign",
      subtitle: "118 題庫＆歷屆超高頻考點｜看到「內外皆黑、腸壁變清楚」立刻警覺腸胃穿孔！",
      source_ref: "講義 p.5, p.38 ｜ 共筆 p.5, p.23–24",
      panel_title: "判讀機制與急診意義",
      image: "lec_18_fig_2.jpg",
      caption: "GI perforation 腸胃穿孔 KUB。白色雙箭頭夾住的即是清楚浮現的腸壁（Double wall sign / Rigler sign）：腸腔內與腸腔外（腹膜腔）皆充滿黑色空氣，使平時不易看見的腸壁兩側對比鮮明。此為急症，須立即會診外科介入。",
      bullets: [
        {
          head: "正常狀態下",
          body: "腸腔內有黑色空氣（{{past:Intraluminal air}}），但腸腔外是腹膜腔（peritoneum），理論上只有軟組織或少量腹水，不會有空氣，因此平時只能看到腸內側邊界。"
        },
        {
          head: "Double wall sign 機轉",
          body: "當發生中空臟器穿孔（{{past:Hallow organ perforation}}）時，空氣漏出到腹膜腔形成 {{past:Intraperitoneal free air}}。此時腸壁內外兩側同時接觸低密度黑色空氣，把白色的腸壁像描邊一樣清楚襯托出來。"
        },
        {
          head: "臨床警訊",
          body: "此徵象代表 @@pneumoperitoneum（氣腹）@@ 與緊急腸胃道穿孔，屬於內外科急症，必須盡速安排進一步評估與外科處理。",
          exam: "118 老師題庫直接列出：Intraluminal air、Intraperitoneal free air、Hallow organ perforation 三者皆正確（All correct）！複選題版（112–116）記得排除膽囊息肉、脾血腫、肝撕裂傷。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "雙重對比檢查原理與正常食道／胃影像",
      subtitle: "理解「刷油漆＋吹氣球」的顯影邏輯：正對比鋇劑（白）＋負對比空氣（黑）",
      source_ref: "講義 p.7–8 ｜ 共筆 p.6–7",
      prose: "針對中空臟器（hollow organ），傳統 @@Single contrast（單一對比）@@ 內腔灌滿白色鋇劑，主要用於功能性檢查（看有無阻塞或外壓）。\n而 @@Double-contrast examination（雙重對比）@@ 使用 {{past:Air + barium}}：先讓病人喝入或從肛門灌入白色鋇劑（positive contrast）塗抹黏膜表面（像刷油漆），再打入黑色空氣（negative contrast）將腸壁撐開（像吹氣球），藉此清楚觀察五大重點：\n- @@Wall of bowel@@：腸壁光滑度\n- @@Mucosal fold@@：黏膜皺摺走向\n- @@Filling defect@@：充盈缺損（無鋇劑的黑色區域）\n- @@Stricture@@：狹窄（鑑別良性或惡性）\n- @@Ulceration@@：潰瘍（可見對比劑堆積 contrast pooling）",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_4.jpg",
          caption: "左圖為@@單一對比（single contrast）@@：管腔內充滿白色鋇劑，適合看輪廓與通道是否暢通；右圖為@@雙重對比（double contrast）@@：白色鋇劑均勻包覆黏膜、黑色空氣將腔室撐大，可細看黏膜皺摺（rugae folds）。"
        },
        {
          image: "lec_18_fig_5.jpg",
          caption: "正常食道與胃雙重對比。左上可見順暢開啟的 @@EG junction（食道胃交界）@@；若突然斷掉或不平滑即懷疑病變。右上為閉合時的賁門（cardia），外觀常被形容像「五爪蘋果」。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "正常胃黏膜與十二指腸 C-loop 判讀",
      subtitle: "認識胃小區（area gastrica）與後腹腔定位的十二指腸",
      source_ref: "講義 p.9–10 ｜ 共筆 p.8",
      prose: "檢查胃部時，常會讓病人躺在檢查床上翻轉（如旋轉烤雞一般），使鋇劑能均勻塗佈在整個胃壁黏膜上。正常可見網狀排列的 @@胃小區（area gastrica）@@。\n十二指腸（Duodenum）呈典型的 @@C-loop@@ 走向，位在 @@後腹腔（retroperitoneum）@@，現在主要用於確認狹窄或病灶位在哪一段。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_6.jpg",
          caption: "正常胃部雙重對比影像：標示賁門（cardia）、胃底部（fundus）、胃體部（body）、黏膜皺摺（mucosal fold）與網格狀的 @@胃小區（area gastrica）@@。"
        },
        {
          image: "lec_18_fig_7.jpg",
          caption: "正常十二指腸：左為單一對比（可見幽門 pylorus），右為雙重對比呈現清晰的 C-loop、十二指腸球部（duodenal bulb）與乳頭（duodenal papilla）位置。"
        }
      ]
    },
    {
      layout: "figure_study",
      title: "正常小腸判讀：Jejunum vs Ileum 與 Rule of 3",
      subtitle: "超高頻考點｜免背死數字，只要記住「空腸 > 迴腸（多、厚、粗）」！",
      source_ref: "講義 p.11 ｜ 共筆 p.9, p.24",
      panel_title: "小腸雙重對比三大比較與記憶法則",
      image: "lec_18_fig_8.jpg",
      caption: "正常小腸雙重對比。上方與中段的 @@空腸（Jejunum）@@ 皺摺密集、厚實且管徑較寬；右下方靠近末端的 @@迴腸（Ileum）@@ 皺摺明顯較稀疏、較薄且管徑較細。",
      bullets: [
        {
          head: "黏膜皺摺密度（Mucosal fold）",
          body: "{{past:Jejunum：4–7 / inch}}（多） vs {{past:Ileum：2–4 / inch}}（少）。",
          exam: "歷屆考題最常將這組數字對調（寫成 jejunum 2–4、ileum 4–7）作為錯誤選項！"
        },
        {
          head: "皺摺厚度（Thickness of folds）",
          body: "Jejunum：@@2 mm@@（厚） vs Ileum：@@1–1.5 mm@@（薄）。"
        },
        {
          head: "腸腔直徑（Lumen diameter）",
          body: "Proximal jejunum：@@4.5 cm@@（粗） vs Ileum：@@3.5 cm@@（細）。"
        },
        {
          head: "腸壁厚度與 Rule of 3（今年補充）",
          body: "正常小腸壁厚度為 {{past:1–2 mm}}（臨床快速判讀記 @@Rule of 3@@：腸壁厚度 @@< 3 mm@@、小腸直徑 @@< 3 cm@@）。"
        }
      ]
    },
    {
      layout: "comparison_table",
      title: "大腸解剖分段必背：腹膜內 vs 後腹腔",
      subtitle: "112–117 五次連考！「升、橫、降、乙、直」剛好交錯排列",
      source_ref: "講義 p.12 ｜ 共筆 p.10, p.24",
      headers: ["大腸分段（順序）", "解剖位置（必考！）", "臨床意義與考點延伸"],
      rows: [
        [
          "Ascending colon\n升結腸",
          "{{past:Retroperitoneal}}\n後腹腔",
          "固定於後腹壁；腫瘤或穿孔常局限於後腹腔"
        ],
        [
          "Transverse colon\n橫結腸",
          "{{past:Intraperitoneal}}\n腹膜內（具橫結腸繫膜）",
          "考古題常問「下列何者不在後腹腔？」正解即為 {{past:Transverse colon}}！與胃以 @@gastrocolic ligament@@ 相連，故胃癌腹膜播散（seeding）最容易掉到橫結腸。"
        ],
        [
          "Descending colon\n降結腸",
          "{{past:Retroperitoneal}}\n後腹腔",
          "固定於左側後腹壁"
        ],
        [
          "Sigmoid colon\n乙狀結腸",
          "{{prof:Intraperitoneal}}\n腹膜內（具乙狀結腸繫膜）",
          "活動度高，臨床常見扭結（volvulus）與憩室疾病；若選項出現 Sigmoid colon 也屬腹膜內！"
        ],
        [
          "Rectum\n直腸",
          "{{past:Retroperitoneal}}\n後腹腔（主要部分）",
          "歷屆題目明確將升、降結腸與直腸列為後腹腔選項"
        ]
      ],
      footer: {
        kind: "mnemonic",
        title: "一秒交錯口訣",
        body: "沿著消化道順序背：「升 → 橫 → 降 → 乙 → 直」＝「@@後 → 內 → 後 → 內 → 後@@」。只需記住「{{past:橫、乙在腹膜內}}」（橫乙＝內），其餘三大段皆在後腹腔！"
      }
    },
    {
      layout: "narrative_figure",
      title: "正常結腸雙重對比影像與迴盲瓣",
      subtitle: "認識各段相對位置、肝彎、脾彎與迴盲瓣（ileocecal valve）",
      source_ref: "講義 p.12 ｜ 共筆 p.10, p.25",
      prose: "進行大腸雙重對比灌腸攝影時，若病人採取側躺姿勢（例如右側朝上、左側朝下），黑色的空氣會自然浮到位於上方的右半大腸，白色的鋇劑則沉在下方，幫助雙重對比顯影。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_9.jpg",
          caption: "正常結腸雙重對比灌腸攝影。由右下方的盲腸（cecum）依序標示升結腸、結腸肝彎、橫結腸、結腸脾彎、降結腸、乙狀結腸至直腸。"
        },
        {
          image: "lec_18_fig_10.jpg",
          caption: "右下腹盲腸（cecum）特寫，清楚可見突出的 @@迴盲瓣（ileocecal valve）@@ 構造，避免誤判為息肉或腫瘤充盈缺損。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "雙重對比六大診斷要點與食道病變",
      subtitle: "區分良性的三級收縮（spasm）與惡性食道癌的肩狀邊緣（shoulder edge）",
      source_ref: "講義 p.13–15 ｜ 共筆 p.10–11",
      prose: "判讀雙重對比 X 光的六大通用項目：\n1. @@Motility（動力）@@：蠕動、柔軟度與排空功能。\n2. @@Luminal contour（管腔外形）@@：擴張、狹窄（stenosis）或變形。\n3. @@Mucosal folds（黏膜皺摺）@@：萎縮、肥大、錯亂、棒狀增厚（clubbing）或破壞。\n4. @@Ulceration（潰瘍）@@：糜爛、潰瘍、穿孔或瘻管（fistula）。\n5. @@Filling defect（充盈缺損）@@：結節、息肉狀腫塊或環狀缺損。\n6. @@Indentation and displacement（切跡與移位）@@：外部或黏膜下腫塊造成的壓跡。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_11.jpg",
          caption: "@@三級收縮（tertiary contraction）@@，呈現典型的 @@螺旋狀食道（corkscrew esophagus）@@，見於瀰漫性食道痙攣（DES）。老師提醒：許多初學者誤以為長了腫瘤，其實這是食道正在痙攣收縮！"
        },
        {
          image: "lec_18_fig_12.jpg",
          caption: "@@食道癌（carcinoma of esophagus）@@。Patient A 可見不規則管腔狹窄（irregular narrowing）與黏膜破壞（mucosal destruction）；Patient B 呈現典型@@肩狀邊緣（shoulder edge）@@，管腔突然中斷且僵硬。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "食道癌 CT 橫斷面與胃食道逆流（GERD）",
      subtitle: "無法接受胃鏡的患者才考慮以造影劑輔助診斷 GERD",
      source_ref: "講義 p.15–16 ｜ 共筆 p.11–12",
      prose: "在實務上，食道癌除了雙重對比攝影外，也常搭配 @@CT 橫斷面@@ 評估腫瘤管壁增厚與周邊侵犯範圍。\n@@GERD（胃食道逆流）@@ 主要依賴內視鏡診斷，僅在無法執行胃鏡的患者使用對比劑檢查：請病人稍微平躺、腹部用力，若顯影劑逆流至食道即可確診。長期反覆侵蝕會從單純逆流演變為食道炎與狹窄。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_13.jpg",
          caption: "食道癌 CT 橫斷面影像（右圈處）：清楚顯示食道管壁明顯增厚與管腔內軟組織腫瘤（tumor mass）。腫瘤造成的狹窄通常比慢性發炎更加急驟中斷。"
        },
        {
          image: "lec_18_fig_14.jpg",
          caption: "GERD 三階段變化：左為 @@GE reflux@@（鋇劑被擠回食道）；中為 @@Reflux esophagitis@@（黏膜出現細小白點小潰瘍）；右為長期慢性發炎導致的 @@Stricture（食道狹窄）@@。"
        }
      ]
    },
    {
      layout: "contrast_columns",
      title: "良性 vs 惡性胃潰瘍（Gastric Ulcer）核心鑑別",
      subtitle: "用「有沒有突出胃小彎」與「放射皺摺有沒有到達凹口」快速分辨！",
      source_ref: "講義 p.17–18 ｜ 共筆 p.12–13",
      columns: [
        {
          title: "良性胃潰瘍（Benign gastric ulcer）",
          bullets: [
            {
              head: "側面突出表現",
              body: "潰瘍常見於@@胃小彎（lesser curvature）@@，側位像可見潰瘍@@突出於胃腔輪廓之外@@（projecting beyond the lumen，像小香菇或火山口）。"
            },
            {
              head: "正面放射皺摺",
              body: "正面像可見圓形鋇劑聚積，周邊呈@@放射狀黏膜皺摺平滑伸達潰瘍凹口邊緣@@（reaching the edge of ulcer crater）。"
            },
            {
              head: "Hampton's line",
              body: "潰瘍頸部可見一條 @@1–2 mm 寬的透光細線（translucent line）@@，屬於非常經典的良性潰瘍徵象。"
            }
          ]
        },
        {
          title: "惡性胃潰瘍（Malignant gastric ulcer）",
          bullets: [
            {
              head: "側面輪廓",
              body: "潰瘍凹口位在腫瘤內部，因此@@不會突出於胃腔輪廓之外@@（does not project from the lumen）。"
            },
            {
              head: "放射皺摺中斷",
              body: "受腫瘤浸潤與纖維化影響，周邊黏膜皺摺@@無法延伸到達潰瘍凹口@@（do not reach the ulcer crater），常呈現中斷、扭曲或棒狀腫大。"
            },
            {
              head: "邊界形態",
              body: "相較於良性潰瘍的圓整邊界，惡性潰瘍因組織纖維化與腫瘤破壞，邊界通常@@不規則（irregular）@@。"
            }
          ]
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "良性 vs 惡性胃潰瘍：雙重對比影像對照",
      subtitle: "對照真實病理外觀、放射皺摺與 Hampton's line",
      source_ref: "講義 p.17–18 ｜ 共筆 p.12–13",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_15.jpg",
          caption: "@@良性胃潰瘍@@。上：內視鏡可見圓整凹口與平滑集中皺摺；中：雙重對比可見放射狀皺摺直達潰瘍邊緣；下：箭頭處即為良性特徵 @@Hampton's line（1–2 mm 透光線）@@。"
        },
        {
          image: "lec_18_fig_16.jpg",
          caption: "@@惡性胃潰瘍@@。箭頭指出胃皺摺在距離潰瘍凹口前即因腫瘤浸潤而中斷、無法繼續延伸，且潰瘍邊界較不規則。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "胃癌（Carcinoma of Stomach）：局部僵硬與皮革袋狀胃",
      subtitle: "掌握黏膜破壞、結節、局部僵硬與最嚴重的瀰漫型胃癌",
      source_ref: "講義 p.19–20 ｜ 共筆 p.13",
      prose: "胃癌在雙重對比攝影下常見三大黏膜警訊：@@mucosal destruction / interruption / clubbing（破壞、中斷、棒狀腫大）@@、@@nodules（結節）@@，以及 @@focal wall rigidity（局部胃壁僵硬）@@。\n當腫瘤瀰漫浸潤整個胃壁時，則稱為 @@Linitis plastica（皮革袋狀胃）@@，屬於極具侵襲性的晚期胃癌。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_17.jpg",
          caption: "胃癌造成正常的平滑胃小彎曲線出現曲折、不規則與局部僵硬（focal wall rigid）。"
        },
        {
          image: "lec_18_fig_18.jpg",
          caption: "@@Linitis plastica（皮革袋狀胃）@@：整個胃部因廣泛癌細胞浸潤而@@狹窄縮小、黏膜皺摺消失、胃壁僵硬缺乏蠕動@@。講義記為「排空速度很快」（共筆補充：視阻塞位置而定，快或慢皆有可能）。"
        }
      ]
    },
    {
      layout: "figure_study",
      title: "胃癌充盈缺損與胃息肉（Gastric Polyp）惡性特徵",
      subtitle: "112–117 高頻必考！尺寸越大，惡性風險越高（千萬別把 1% 與 25% 背反！）",
      source_ref: "講義 p.21–22 ｜ 共筆 p.14, p.25",
      panel_title: "息肉良惡性評估四大維度",
      figures: [
        {
          image: "lec_18_fig_19.jpg",
          caption: "胃癌呈現不規則的@@充盈缺損（irregular filling defect，左）@@或向內凸出的腫塊（右），把白色鋇劑推開。"
        },
        {
          image: "lec_18_fig_20.jpg",
          caption: "胃息肉（黃色箭頭處），雙重對比下外觀被老師形容像一顆小香菇。"
        }
      ],
      fig_pos: "bottom",
      fig_grid: true,
      bullets: [
        {
          head: "Size 大小（必考數值！）",
          body: "{{past:< 1 cm：約 1% 惡性}}；{{past:> 2 cm：約 25% 惡性}}（通常以 1 cm 作分界，越大越偏惡性）。",
          exam: "歷屆考古題（112、114、115、117）直接將這組百分比對調作為錯誤選項，務必一眼抓出！"
        },
        {
          head: "Surface 表面形態",
          body: "良性傾向 {{past:smooth（平滑）}}；惡性傾向 {{past:irregular（不規則、邊界毛糙）}}。"
        },
        {
          head: "Number 數量",
          body: "良性多為 {{past:single（單一）}}；惡性風險較高者偏向 {{past:multiple（多發性）}}。"
        },
        {
          head: "Morphology 基底形態",
          body: "{{past:Sessile（廣基性／無柄）}} vs {{past:stalk（有柄）}}。註：邱老師早期說廣基偏惡性、有柄偏良性；近年補充此單一特徵與惡性關聯較不明確，考試仍以講義列舉為準。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "黏膜下腫瘤（SMT）與十二指腸潰瘍（DU）",
      subtitle: "理解「表面黏膜正常但輪廓被頂起」的 Double contour 徵象",
      source_ref: "講義 p.23, p.28 ｜ 共筆 p.15, p.17",
      prose: "大部分胃腫瘤長在黏膜層（mucosa）內；若腫瘤位於@@黏膜下層（submucosal tumor）@@，雙重對比下表面的黏膜皺摺看起來可能完全正常，但影像密度增加，並呈現兩大經典特徵：\n- @@Indentation（切跡／壓跡）@@：形成重疊輪廓 @@double contour@@。\n- @@Displacement（移位）@@：將相鄰管腔推向一側。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_21.jpg",
          caption: "@@黏膜下腫瘤（SMT）@@。上圖可見平滑的凹陷壓跡與重疊影子（indentation / double contour）；下圖可見腫塊推動管腔產生移位（displacement）。"
        },
        {
          image: "lec_18_fig_24.jpg",
          caption: "@@十二指腸潰瘍（DU）@@：左起急性、慢性與球後潰瘍（postbulbar ulcer）。若看到管腔不規則或出現狹窄（stricture），臨床上需進一步追蹤處理。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "早期胃癌與晚期胃癌 Borrmann 分類",
      subtitle: "認識大體外觀分類即可（講義註記早期胃癌不太考，僅供觀念參考）",
      source_ref: "講義 p.24–26 ｜ 共筆 p.16",
      low_priority: true,
      prose: "（講義註記早期胃癌應不會考、今年建議稍微認識外觀即可；胃癌淋巴結 Zones 1–16 影像分區亦非本堂考題重點。）\n- @@早期胃癌（EGC）@@：侷限於黏膜或黏膜下層，分為 Type I 息肉型（>0.5 cm）、Type II 表淺型（a 高起 <0.5 cm、b 扁平、c 凹陷未超過黏膜肌層）與 Type III 低凹潰瘍型。\n- @@晚期胃癌 Borrmann 分類@@：Type I 無潰瘍息肉狀；Type II 邊界銳利的潰瘍碟狀腫瘤；Type III 邊界不銳利的潰瘍腫瘤；Type IV 瀰漫浸潤型（即皮革袋狀胃）。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_22.jpg",
          caption: "早期胃癌（EGC）雙重對比外觀：Type I（息肉型）、Type IIa（表淺高起型）與 Type IIc（表淺凹陷型）。"
        },
        {
          image: "lec_18_fig_23.jpg",
          caption: "晚期胃癌 Borrmann 分類示意圖（Type I 至 Type IV 浸潤型）。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "結腸腺瘤：有柄息肉（Mexican Hat Sign）vs 廣基息肉",
      subtitle: "影像學超經典名詞！記住「墨西哥帽」代表從正面角度看有柄息肉",
      source_ref: "講義 p.29–30 ｜ 共筆 p.18",
      prose: "大腸腺瘤（colonic adenoma）依據有無息肉柄（stalk）分為兩大類：\n- @@Pedunculated polyp（有柄息肉）@@：側面看像棒棒糖（黑色處是柄，外層白色是鋇劑塗層）；從正面角度（en face）看則呈現極具特色的 @@Mexican hat sign（墨西哥帽徵象）@@——外環是息肉頭部的鋇劑塗層，內環則是透過頭部隱約看見圍繞在息肉柄周圍的鋇劑半月影。\n- @@Sessile polyp（廣基息肉）@@：無柄、基底較寬。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_25.jpg",
          caption: "@@有柄息肉（pedunculated polyp）@@。上圖呈現側面棒棒糖外觀（黑為 stalk、白為 barium）；下圖為正面角度（en face）呈現的經典 @@Mexican hat sign@@。"
        },
        {
          image: "lec_18_fig_26.jpg",
          caption: "@@廣基息肉（sessile polyp）@@，箭頭指出基底寬闊、沒有明顯柄部的結腸隆起病灶。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "大腸癌（一）：環狀腺癌與 Apple Core Sign",
      subtitle: "老師提醒高機率考點！周邊一圈收縮、邊緣陡峭中斷且黏膜破壞",
      source_ref: "講義 p.31 ｜ 共筆 p.19",
      prose: "{{prof:Annular carcinoma（環狀腺癌）}} 是大腸癌最經典的影像題型：\n- @@Focal circumferential narrowing@@：局部環狀、對稱性管腔狹窄。\n- {{prof:Apple core sign（蘋果核徵象）}}：狹窄處像被咬了一口的蘋果核，兩端急驟突起亦可稱 shoulder sign。\n- @@Margins are abrupt@@：病灶邊界陡峭中斷。\n- @@Mucosa is destroyed@@：該區黏膜構造遭腫瘤破壞。",
      fig_pos: "bottom",
      fig_grid: true,
      figures: [
        {
          image: "lec_18_fig_27.jpg",
          caption: "大腸癌典型 {{prof:Apple core sign}}（藍圈與黃箭頭處），對照右側蘋果核剪影，顯示局部環狀陡峭狹窄。"
        },
        {
          image: "lec_18_fig_28.jpg",
          caption: "同一病理機制的不同切面影像，箭頭處清晰呈現急驟中斷的邊緣（abrupt margins）與遭破壞的黏膜。"
        }
      ]
    },
    {
      layout: "narrative_figure",
      title: "大腸癌（二）：息肉狀腺癌與跳過／延伸內容",
      subtitle: "大型無柄、不對稱花椰菜狀腫塊；大腸癌 CT 分期與 GI 出血下堂詳談",
      source_ref: "講義 p.32–34 ｜ 共筆 p.19–21",
      prose: "{{prof:Polypoid carcinoma（息肉狀腺癌）}} 則呈現大型、無柄、形狀@@不對稱（asymmetrical）@@的腫塊（sessile mass），外觀常被形容像一朵花椰菜。\n（註：大腸癌 CT 分期 I–IV 課堂跳過；消化道出血血管攝影三發現——@@Angiodysplasia 血管構造不良／AVM@@、@@Contrast extravasation 對比劑外溢 [CTA 最準]@@ 與 @@Hypervascular tumor 高血管性腫瘤@@——將在下一堂課專章介紹。）",
      image: "lec_18_fig_29.jpg",
      caption: "息肉狀大腸癌（polypoid carcinoma）。上為雙重對比可見巨大不對稱充盈缺損（黃箭頭）；下為 CT 橫斷面顯示突入腸腔的大型軟組織腫塊。"
    },
    {
      layout: "figure_study",
      title: "急性腸缺血（CT）：Double Halo / Target Sign 與血栓",
      subtitle: "118 題庫＆歷屆超高頻考點！掌握腸缺血三大 CT 徵象與「膽道氣」陷阱",
      source_ref: "講義 p.35, p.37 ｜ 共筆 p.21, p.23–25",
      panel_title: "Acute Intestinal Ischemia 核心影像判讀",
      figures: [
        {
          image: "lec_18_fig_30.jpg",
          caption: "腹部 CT 橫斷面。箭頭指出受損小腸腸壁不正常增厚與分層顯影，呈現紅藍同心圓般的 {{past:Double halo sign}}／{{past:Target sign}}（像甜甜圈：暗層代表水腫，亮層代表顯影黏膜與漿膜）。"
        },
        {
          image: "lec_18_fig_31.jpg",
          caption: "冠狀重組 CT 清楚顯示並行的 @@SMA（紅線）@@ 與 @@SMV（藍線）@@；若內部出現暗色充盈缺損，即代表 {{past:SMA or SMV thrombosis}}。"
        }
      ],
      fig_pos: "bottom",
      fig_grid: true,
      bullets: [
        {
          head: "CT 腸壁徵象",
          body: "異常腸壁增厚並呈同心圓分層顯影，稱為 {{past:Double halo sign}} 或 {{past:Target sign}}（亦稱 donut sign）。"
        },
        {
          head: "血管阻塞徵象",
          body: "直接看到 {{past:SMA or SMV thrombosis}}（上腸系膜動脈或靜脈血栓造成的 filling defect）。"
        },
        {
          head: "缺血壞死產氣路徑（必考鑑別！）",
          body: "嚴重缺血可出現 {{past:Pneumatosis intestinalis}}（PI，腸壁積氣），氣體會沿靜脈系統回流形成 {{past:SMV gas}} 與 {{past:Portal vein gas}}。",
          exam: "陷阱題（114、116、117）：下列何者「不是」腸缺血徵象？正解必選 {{past:Pneumobilia（膽道積氣）}}！因為氣體跑進 SMV 與肝門靜脈，不會跑進膽道系統。"
        }
      ]
    },
    {
      layout: "figure_study",
      title: "急性腸缺血（Angiography）：腸系膜動脈堵塞",
      subtitle: "認識血管突然中斷的急診血管攝影影像",
      source_ref: "講義 p.36 ｜ 共筆 p.22",
      panel_title: "血管攝影判讀重點",
      image: "lec_18_fig_32.jpg",
      caption: "2006 年臨床病例血管攝影（Angiography）。藍色虛線處可見主要血管分支突然中斷、遠端藍圈內幾乎無血流灌注（上或下腸系膜動脈堵塞）。老師幽默提醒：病況嚴重成這樣，臨床應盡快評估緊急手術而非延誤！",
      bullets: [
        {
          head: "典型表現",
          body: "可見 @@SMA 或 IMA 分支突然截斷@@，對應腸段供應區域呈現大片無顯影空白區。"
        },
        {
          head: "臨床時機提醒",
          body: "急性腸缺血進展迅速，若已懷疑廣泛壞死或腹膜炎，應優先爭取外科手術介入時間。"
        },
        {
          head: "與 CT 互補",
          body: "第一線急診診斷首選為 @@CT / CTA@@，能快速一次評估腸壁 Target sign、PI、Portal vein gas 與 SMA/SMV 血栓。"
        }
      ]
    },
    {
      layout: "clinical_takeaways",
      title: "考前 1 分鐘秒殺總整理（超級考古 9 題全收錄）",
      subtitle: "確認每一條都能一眼反射選出正解，並小心助教改寫成反向提問！",
      source_ref: "講義 p.37–38 ｜ 共筆 p.23–28",
      take_homes: [
        {
          head: "1. 雙重對比成分與趨勢",
          body: "Double contrast ＝ {{past:Air + barium}}；為近年 {{past:使用率下降的檢查}}（CT、MRI、Endoscopy 上升）。"
        },
        {
          head: "2. 腹膜內大腸 vs 後腹腔大腸",
          body: "只有 {{past:橫結腸（Transverse）}} 與 {{prof:乙狀結腸（Sigmoid）}} 在腹膜內；升結腸、降結腸、直腸皆在後腹腔。"
        },
        {
          head: "3. Double Wall Sign（118 題庫！）",
          body: "見於腸胃穿孔：同時涵蓋 {{past:Intraluminal air}}、{{past:Intraperitoneal free air}} 與 {{past:Hallow organ perforation}}。"
        },
        {
          head: "4. 小腸參數比較",
          body: "皺摺密度（4–7 vs 2–4/inch）、厚度（2 vs 1–1.5 mm）、直徑（4.5 vs 3.5 cm）皆為 @@空腸 > 迴腸@@；腸壁厚度 {{past:1–2 mm}}（< 3 mm）。"
        },
        {
          head: "5. 胃息肉惡性風險",
          body: "{{past:< 1 cm：1% 惡性}}；{{past:> 2 cm：25% 惡性}}。表面不規則、多發性較偏惡性。"
        },
        {
          head: "6. 急性腸缺血（118 題庫！）",
          body: "CT 見 {{past:Double halo sign}}／{{past:Target sign}}、{{past:SMA or SMV thrombosis}}、{{past:Pneumatosis intestinalis}}、SMV / Portal vein gas；絕對沒有 {{past:Pneumobilia}}！"
        }
      ],
      mnemonic_title: "高頻記憶口訣與經典徵象速查",
      mnemonics: "1. @@升橫降乙直＝後內後內後@@（只記「橫乙在內」）。\n2. @@空腸什麼都比較大@@（多、厚、粗皆 Jejunum > Ileum）。\n3. @@1% 小於 1、25% 大於 2@@（胃息肉越大越危險，別被對調選項騙）。\n4. @@缺血產氣走血管、不走膽道@@（有 PI、SMV gas、Portal vein gas；排除 Pneumobilia）。\n5. @@經典名詞三劍客@@：良性胃潰瘍 → @@Hampton's line@@；有柄結腸息肉 → @@Mexican hat sign@@；環狀大腸癌 → @@Apple core sign@@。\n6. @@應試防雷提醒@@：歷屆簡答雖然幾乎全為 D，但考前必看清題幹是否改成「何者錯誤 / NOT / 以上皆非」！"
    }
  ],
  quizzes: [
    {
      year: "118題庫、117-61、116-51",
      stem: "What is “intestinal ischemia” images?",
      image: "lec_18_q_1.jpg",
      options: [
        {
          label: "A",
          text: "Double halo sign",
          correct: false,
          explain: "Double halo sign 正確，但 B、C 同樣正確，應選最完整的 D。"
        },
        {
          label: "B",
          text: "Target sign",
          correct: false,
          explain: "Target sign（同心圓分層顯影）正確，但 A、C 同樣正確。"
        },
        {
          label: "C",
          text: "SMA or SMV thrombosis",
          correct: false,
          explain: "SMA 或 SMV 血栓造成腸缺血正確，但 A、B 同樣正確。"
        },
        {
          label: "D",
          text: "All correct",
          correct: true,
          explain: "正解！急性腸缺血在 CT 上同時具備 abnormal bowel wall thickening & enhancement（Double halo / Target sign）以及 SMA/SMV thrombosis。"
        }
      ],
      explain_image: "lec_18_fig_30.jpg",
      explain_caption: "對照標註版 CT：紅藍同心圓顯示異常增厚顯影的腸壁（Double halo / Target sign）。",
      takeaway: "今年（118）代課老師課堂直接給出的題庫之一！注意助教可能將 All correct 改成反向敘述或以上皆非。"
    },
    {
      year: "118題庫、117-62、116-53",
      stem: "Which is “Double wall sign” images?",
      image: "lec_18_q_2.jpg",
      options: [
        {
          label: "A",
          text: "Intraluminal air",
          correct: false,
          explain: "腸腔內空氣是構成 Double wall sign 的內側對比，但 B、C 也皆正確。"
        },
        {
          label: "B",
          text: "Intraperitoneal free air",
          correct: false,
          explain: "腹膜腔游離空氣構成外側對比，但 A、C 也皆正確。"
        },
        {
          label: "C",
          text: "Hallow organ perforation",
          correct: false,
          explain: "中空臟器穿孔（原文拼為 Hallow）是造成游離空氣的原因，但 A、B 也皆正確。"
        },
        {
          label: "D",
          text: "All correct",
          correct: true,
          explain: "正解！Double wall sign（Rigler sign）即腸腔內（intraluminal）與腸腔外（intraperitoneal free air）同時存在低密度空氣，代表中空臟器穿孔。"
        }
      ],
      explain_image: "lec_18_fig_2.jpg",
      explain_caption: "對照標註版 KUB：雙白箭頭夾住兩側皆為黑色空氣而清晰浮現的腸壁（Double wall sign）。",
      takeaway: "今年（118）老師直接預告的另一題題庫！看到內外皆空氣立刻連結 GI perforation。"
    },
    {
      year: "117-74、116-52、115-12、114-12、112",
      stem: "Which one was NOT in retroperitoneal space?",
      options: [
        {
          label: "A",
          text: "Ascending colon",
          correct: false,
          explain: "升結腸位於後腹腔（retroperitoneal）。"
        },
        {
          label: "B",
          text: "Descending colon",
          correct: false,
          explain: "降結腸位於後腹腔（retroperitoneal）。"
        },
        {
          label: "C",
          text: "Rectum",
          correct: false,
          explain: "直腸（依本講義分類）位於後腹腔（retroperitoneal）。"
        },
        {
          label: "D",
          text: "Transverse colon",
          correct: true,
          explain: "正解！橫結腸（Transverse colon）與乙狀結腸（Sigmoid colon）位於腹膜內（intraperitoneal）。"
        }
      ],
      takeaway: "五次連考超級必背：升、橫、降、乙、直＝後、內、後、內、後。橫結腸與胃以 gastrocolic ligament 相連，胃癌播散最常掉到橫結腸。"
    },
    {
      year: "117-63、115-14、114-14、112",
      stem: "Which one is incorrect?",
      options: [
        {
          label: "A",
          text: "Wall thickness of small bowel: 1-2mm",
          correct: false,
          explain: "正確。正常小腸壁厚度約 1–2 mm（臨床 Rule of 3 記 < 3 mm）。"
        },
        {
          label: "B",
          text: "Lumen diameter: proximal jejunum: 4.5cm; ileum: 3.5cm",
          correct: false,
          explain: "正確。近端空腸管徑（4.5 cm）大於迴腸（3.5 cm）。"
        },
        {
          label: "C",
          text: "Thickness of folds: jejunum: 2mm; ileum: 1-1.5mm",
          correct: false,
          explain: "正確。空腸黏膜皺摺厚度（2 mm）大於迴腸（1–1.5 mm）。"
        },
        {
          label: "D",
          text: "Mucosal fold: jejunum 2-4/ inch; ileum 4-7/ inch",
          correct: true,
          explain: "正解（敘述錯誤）！數字剛好寫反：空腸（jejunum）較密集為 4–7 / inch，迴腸（ileum）較稀疏為 2–4 / inch。"
        }
      ],
      takeaway: "記憶捷徑：空腸（jejunum）在皺摺密度、皺摺厚度、管徑大小三項數值全面大於迴腸（ileum）。"
    },
    {
      year: "117-68、115-15、114-15、112",
      stem: "Which one is incorrect?（註：共筆原文題號 Q5 與 Q6 於 117 年皆標為 117-68）",
      image: "lec_18_q_3.jpg",
      options: [
        {
          label: "A",
          text: "Gastric polyp includes sessile（廣基性）and stalk（有柄）",
          correct: false,
          explain: "正確。胃息肉外觀確可分為廣基性（無柄）與有柄兩型。"
        },
        {
          label: "B",
          text: "Gastric polyp may have smooth surface or irregular surface",
          correct: false,
          explain: "正確。表面可呈平滑（較偏良性）或不規則（較偏惡性）。"
        },
        {
          label: "C",
          text: "Gastric polyp may presented as single polyp or multiple polyps",
          correct: false,
          explain: "正確。胃息肉可呈單一或多發性（多發性惡性風險較高）。"
        },
        {
          label: "D",
          text: "Gastric polyp, Size: <1cm – 25% malignancy risk; >2cm – 1% malignancy risk",
          correct: true,
          explain: "正解（敘述錯誤）！百分比剛好相反：< 1 cm 僅約 1% 惡性，> 2 cm 高達 25% 惡性風險。"
        }
      ],
      takeaway: "直覺記憶：息肉越大越危險！< 1 cm（1%）vs > 2 cm（25%）。"
    },
    {
      year: "117-68、116-55、114-9",
      stem: "Which one is NOT sign of ischemic bowel disease?",
      options: [
        {
          label: "A",
          text: "Pneumatosis intestinalis",
          correct: false,
          explain: "腸壁積氣（PI）是嚴重腸缺血壞死的典型徵象。"
        },
        {
          label: "B",
          text: "Portal vein gas",
          correct: false,
          explain: "氣體從缺血腸壁經靜脈系統回流至肝門靜脈，屬於急性腸缺血警訊。"
        },
        {
          label: "C",
          text: "SMV gas",
          correct: false,
          explain: "氣體進入上腸系膜靜脈（SMV gas）同樣為腸缺血典型表現。"
        },
        {
          label: "D",
          text: "Pneumobilia",
          correct: true,
          explain: "正解！Pneumobilia 是「膽道積氣」（氣體位在膽管內，如曾做 ERCP 或膽腸瘻管），並非缺血性腸病徵象。"
        }
      ],
      takeaway: "急性腸缺血的氣體路徑：腸壁（PI）→ SMV gas → Portal vein gas，不會跑進膽道（Pneumobilia）。"
    },
    {
      year: "116-53、115-13、114-13、112（應選三項）",
      stem: "Which may be presented with the Double wall sign?（應選三項）",
      options: [
        {
          label: "A",
          text: "Gall bladder polyps",
          correct: false,
          explain: "膽囊息肉不會造成腹膜腔游離空氣或 Double wall sign。"
        },
        {
          label: "B",
          text: "Splenic hematoma",
          correct: false,
          explain: "脾臟血腫屬實質臟器出血，不會產生腸外自由空氣。"
        },
        {
          label: "C",
          text: "Liver laceration",
          correct: false,
          explain: "肝臟撕裂傷屬實質臟器外傷，與 Double wall sign 無關。"
        },
        {
          label: "D",
          text: "Intraperitoneal free air",
          correct: true,
          explain: "正確（應選三項之一）！腹膜腔游離空氣從外側襯托腸壁。"
        },
        {
          label: "E",
          text: "Intraluminal air",
          correct: true,
          explain: "正確（應選三項之一）！腸腔內空氣從內側襯托腸壁。"
        },
        {
          label: "F",
          text: "Hallow organ perforation",
          correct: true,
          explain: "正確（應選三項之一）！中空臟器穿孔（原文拼為 Hallow）即產生氣腹的根本原因。"
        }
      ],
      takeaway: "本題即「單選版 Double wall sign 題庫」的複選原始版本，正解固定為 DEF 三項！"
    },
    {
      year: "115-11",
      stem: "Which one is the declining utilization of GI examination tools?",
      options: [
        {
          label: "A",
          text: "CT",
          correct: false,
          explain: "CT 掃描快且解剖結構清楚，臨床使用率持續上升。"
        },
        {
          label: "B",
          text: "MRI",
          correct: false,
          explain: "MRI 無輻射且軟組織對比佳，肝膽腎與後腹腔使用率持續上升。"
        },
        {
          label: "C",
          text: "Endoscopy",
          correct: false,
          explain: "內視鏡可直接目視黏膜與切片治療，使用率持續上升。"
        },
        {
          label: "D",
          text: "Double contrast images",
          correct: true,
          explain: "正解！雙重對比鋇劑攝影因操作繁瑣且漸被內視鏡與 CT/MRI 取代，臨床使用率逐年下降。"
        }
      ],
      takeaway: "趨勢題一眼秒殺：CT、MRI、Endoscopy 都在成長；唯一退潮的是 Double contrast images（鋇劑檢查）。"
    },
    {
      year: "114-7、112",
      stem: "What is “double contrast” GI images?",
      options: [
        {
          label: "A",
          text: "Air",
          correct: false,
          explain: "單純空氣僅具負對比，無法像刷油漆般清楚勾勒黏膜皺摺。"
        },
        {
          label: "B",
          text: "Barium",
          correct: false,
          explain: "單純使用鋇劑稱為 single contrast（單一對比）。"
        },
        {
          label: "C",
          text: "Water",
          correct: false,
          explain: "水並非消化道雙重對比 X 光攝影的標準對比劑組合。"
        },
        {
          label: "D",
          text: "Air + barium",
          correct: true,
          explain: "正解！雙重對比檢查結合負對比空氣（black / radiolucent）與正對比鋇劑（white / radiopaque）。"
        }
      ],
      takeaway: "送分基礎題：Double contrast ＝ Barium（塗佈黏膜）＋ Air（撐開管腔）。"
    }
  ]
};
