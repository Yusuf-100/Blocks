window.CARDIO_LECTURES = window.CARDIO_LECTURES || {};
window.CARDIO_LECTURES["29"] = {
  "meta": {
    "id": "29",
    "code": "20260906-2",
    "title": "影像診斷學 II：MRI 物理（T1/T2 弛緩、Gadolinium）與 AI 角色",
    "short_title": "MRI 自旋弛緩 (T1/T2)、分子翻轉率、Gadolinium 順磁顯影劑與 AI",
    "teacher": "吳銘庭",
    "category": 7,
    "cat_label": "類別七｜影像診斷學",
    "difficulty": 3,
    "recommended_years": "108–114（本堂無專屬共筆本文；考題收錄自 20260907-共筆 Part 2 p.33–38 對應吳銘庭醫師 MRI 考古題）",
    "exam_trend": "本堂聚焦「磁振造影（MRI）物理核心」與「AI 在影像醫學的角色」，無專屬文字共筆，但 ==20260907-共筆 Part 2 收錄了 15 題極度穩定的吳醫師 MRI 歷屆考題==。必考四大命題核心：① {{past:T1 relaxation}}（恢復 63% Mz、{{past:脂肪 T1 短}}因翻轉率接近 63 MHz、T1WI 亮，水 T1 長而暗）；② {{past:T2 relaxation}}（Mxy 橫向相位衰減至 37%、與 T1 {{past:同時開始}}、水因質子環境均勻致 T2 長而 T2WI 亮，擅長看水腫）；③ {{past:Gadolinium（Gd）}} 具 {{past:強順磁性（paramagnetic）}}，{{past:縮短 T1 時間}}並主要用於 {{past:T1WI}}，無明顯腎毒性且過敏極少；④ {{past:1.5 Tesla = 地磁 30,000 倍}}、質子最常用（非唯一元素）、DWI 偵測水分子擴散受限（急性梗塞），與「AI-able radiologist 取代 Dis-AI-able radiologist」。"
  },
  "sections": [
    {
      "layout": "editorial_lead",
      "title": "課程總覽與零基礎導讀：不用死背量子力學，用熱力學與「分子翻轉」秒懂 T1 與 T2",
      "subtitle": "T1 看解剖（水暗脂亮）、T2 看病理水腫（水亮）——為什麼打完釓（Gd）腫瘤會在 T1WI 發光？",
      "source_ref": "20260906-2 PPT p.1–48｜20260907-共筆 Part 2 考古題 p.33–38",
      "paragraphs": [
        "許多醫學生一聽到 MRI 就害怕拉莫爾頻率（Larmor frequency）與旋轉座標，其實吳銘庭醫師用一句熱力學直覺就把整堂課打通了：當人體內的氫質子被 90° 無線電波打到高能量、高秩序（低亂度）狀態後，關掉電波，所有分子都會遵循熱力學定律同時做兩件事——@@往 Z 軸「回歸最低能量（T1）」@@，以及@@在 XY 平面「走向最大亂度（T2）」@@。",
        "只要分清「@@Z 軸恢復 63% 叫 T1（能量交換，看誰跟 63 MHz 合拍）@@」與「@@XY 平面衰減到 37% 叫 T2（相位散開，看誰環境最均勻）@@」，再記住顯影劑 ==Gadolinium（釓）== 是「強順磁性物質、靠縮短 T1 讓 T1WI 變亮」，20260907 共筆 Part 2 的 15 題 MRI 考題幾乎可以題題秒殺。"
      ],
      "bullets": [
        {
          "head": "磁場與共振起點",
          "body": "人體水多含大量 {{past:氫質子（proton）}}（最常用但非唯一可用於 MRI 的元素）；{{past:1.5 T = 15,000 Gauss}}，約為地球表面磁場（0.5 Gauss）的 =={{past:30,000 倍}}==，共振頻率為 {{past:63 MHz}}。",
          "exam": true
        },
        {
          "head": "T1 與 T2 弛緩核心考點",
          "body": "T1 與 T2 =={{past:同時開始進行}}==。@@T1 時間越短 → T1WI 訊號越亮@@（{{past:脂肪短 T1}}、{{past:水長 T1}}）；@@T2 時間越長 → T2WI 訊號越亮@@（{{past:水長 T2}}，對{{past:水腫}}最敏感）。",
          "exam": true
        },
        {
          "head": "Gadolinium 顯影劑與 AI 觀點",
          "body": "{{past:Gadolinium}} 具 7 個未成對電子而有=={{past:強順磁性（paramagnetic）}}==，使 {{past:T1 縮短}}、用於 {{past:T1WI}}；@@AI 強項在影像品質與流程優化@@，而非全面取代放射科醫師。",
          "exam": true
        }
      ],
      "exam_focus": "Part 2 歷屆 MRI 考題（108–114）與投影片紅線重點高度一致：\n1. {{past:T1 relaxation}}：Mz 恢復至原始 ==63%== 所需時間稱為 ==T1 time==（@@不是 1/T1，也不是失去 63%@@）。T1 越短 → T1WI 訊號越高；{{past:脂肪（Adipose）}}因分子翻轉頻率接近 {{past:63 MHz}} 而具短 T1（亮），水因轉太快而不共振致長 T1（暗）。\n2. {{past:T2 relaxation}}：Mxy 橫向平面衰減至 37% 所需時間，依賴 spin-spin interaction，==與 T1 同時開始==（@@114-11 寫「T1 完成後才開始 T2」為錯@@）；水分子環境極均勻、coherence 高，因此 T2 長、{{past:T2WI 亮}}（對水腫最敏感）。\n3. {{past:Gadolinium（Gd）}}：{{prof:7 個 unpaired electrons}} → =={{past:強順磁性（paramagnetic）}}==（@@陷阱寫成 diamagnetic 逆磁性@@），=={{past:縮短 T1}}==，主要用在 =={{past:T1WI}}==（@@陷阱寫 T2WI@@），安全近乎無過敏與無急性腎毒性。\n4. 基礎參數：{{past:1.5 T = 地磁 30,000 倍}}；{{past:Proton 最常用}}（Na 等也能用）；@@TR/TE 為可調參數、T1/T2 為組織固有常數@@；{{past:DWI}} 偵測水分子擴散受限（急性梗塞變亮）。",
      "skip_scope": "投影片中部分單純物理座標數學推導頁（Laboratory frame vs Rotatory frame 動畫轉場、Larmor 旋磁比常數推導細項），以及 Hinton 演講年份統計背景細部數字，了解脈絡即可；請將重心放於 T1/T2 曲線對比、分子翻轉率圖表與 Gd 機制。",
      "study_route": "先讀第 3–4 頁（p.3-4）建立 MRI 歷史與 T1WI/T2WI 黃金速查表 → 第 5–7 頁（p.5-7）理解氫質子自旋、Larmor 63 MHz 與 90° RF 翻轉 → 精讀第 8–12 頁（p.8-12）打通 T1（63% 能量交換）、T2（37% 去相位）、組織數值表與分子翻轉速率曲線 → 第 13 頁（p.13）Gd 順磁顯影劑與 DWI → 第 14–15 頁（p.14-15）AI 賦能放射科未來 → 第 16 頁（p.16）總檢核＋15 題考古。"
    },
    {
      "layout": "figure_study",
      "title": "MRI 諾貝爾獎歷史與 T1WI / T2WI 判讀黃金表",
      "subtitle": "2003 諾貝爾獎 Lauterbur & Mansfield；口訣「T1 看解剖脂肪亮，T2 看病灶水發亮」",
      "source_ref": "PPT p.3, 6–7｜共筆 Part 2 p.24–26",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_10.jpg",
          "caption": "MRI 發展史里程碑：從 1970s 空間編碼、1980s 臨床機、2003 Lauterbur & Mansfield 榮獲諾貝爾生理醫學獎，至現代 3T 與平行採集技術。"
        },
        {
          "image": "lec_29_fig_11.jpg",
          "caption": "T1WI vs T2WI 核心速查表：水（T1 暗 / T2 亮）、脂肪（T1 亮 / T2 灰亮）；臨床用途：T1 偏向解剖結構與正常組織，T2 偏向偵測水腫與病理變化（如梗塞／發炎）。"
        }
      ],
      "prose": "MRI 的三大英文字母代表：**M**（Magnetic 磁場）、**R**（Resonance 共振）、**I**（Imaging 影像）。用熱力學一句話講完核心物理：**所有系統放鬆時都會趨向「==最低能量（T1）==」與「==最大亂度／熵（T2）==」**！",
      "bullets": [
        {
          "head": "為什麼人體放進 1.5T 超大磁場不會像磁鐵吸鐵釘？",
          "body": "因為熱擾動讓氫質子排得超亂！即使在 1.5 Tesla（地球磁場 **3 萬倍**，1 T = 10,000 Gauss，地球僅 0.5 Gauss）下，**每 100 萬顆氫質子裡，低能階順向排列的只比反向多出約 5 顆（5 ppm）**，淨磁矩（Mz）極微小。"
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "一眼分辨 T1WI 與 T2WI：從腦室水分、脂肪到病理水腫",
      "subtitle": "看到「腦脊髓液（CSF）黑黑的」就是 T1WI（看解剖）；看到「CSF 白亮亮」就是 T2WI（抓水腫與病變）",
      "source_ref": "PPT p.4–7｜考古 Q4, Q14",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_29_fig_1.jpg",
          "caption": "腦部 MRI 經典判讀對比：左圖腦室內的腦脊髓液（水）呈黑色、皮下脂肪呈亮白色 → 為 **T1WI**；右圖腦室與腦溝內的水分呈明亮白色 → 為 **T2WI**。"
        },
        {
          "image": "lec_29_fig_2.jpg",
          "caption": "T1WI 與 T2WI 訊號對照表：Water 在 T1WI 暗、T2WI 亮；Fat 在 T1WI 亮、T2WI 灰亮。臨床上 T1WI 擅長看解剖構造（Anatomy），T2WI 擅長偵測含水量高的病理水腫與梗塞（Pathology / Infarct）。"
        }
      ],
      "prose": "MRI（Magnetic Resonance Imaging，磁振造影）利用人體磁矩與無線電波共振編碼成像，完全==沒有游離輻射==。讀片第一秒只要看「純水（如腦室 CSF、眼球、膀胱）」的顏色就能立刻辨認權重：",
      "bullets": [
        {
          "head": "T1-Weighted Image（T1WI｜最低能量弛緩）",
          "body": "呈現各組織的 T1 差異：**水（Water）呈暗黑、脂肪（Fat）呈亮白**。因組織界線分明，最適合用來評估正常解剖構造（Anatomy）；打入 Gadolinium 顯影劑後也主要用 T1WI 抓腫瘤或瘢痕。"
        },
        {
          "head": "T2-Weighted Image（T2WI｜最大亂度弛緩）",
          "body": "呈現各組織的 T2 差異：**水（Water）呈明亮白色**、脂肪為灰亮。由於幾乎所有發炎、腫瘤、缺血與{{past:腦水腫（brain edema）}}都會伴隨組織含水量上升，因此 =={{past:不打顯影劑的 T2WI}} 是偵測腦水腫與病變最敏感的序列==（考古 Q14）。",
          "exam": true
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "MRI 物理起點：氫質子自旋、1.5 T 主磁場與 90° RF 脈衝翻轉",
      "subtitle": "為什麼平常人體不會吸鐵釘？1.5 Tesla 磁場裡百萬個質子其實只多了 5 個淨磁矩（5 ppm）",
      "source_ref": "PPT p.8–24｜考古 Q7, Q11, Q15",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_29_fig_3.jpg",
          "caption": "90° 射頻脈衝（90° RF pulse）作用示意：同頻率（63 MHz）的 RF 波讓低能階質子吸收能量躍遷至高能階，使 Z 軸淨磁矩 `Mz` 歸零，同時所有自旋在 XY 平面聚齊相位（coherence），等同把淨磁矩從 Z 軸翻轉 90° 至 Y 軸（`My`）。"
        }
      ],
      "prose": "人體超過 70% 是水，每個水分子有兩個氫原子，其原子核僅含單一帶正電且自轉的質子（proton），依安培右手定則就像微小的磁棒（spin）。但平常各質子方向雜亂無章，總磁矩互相抵銷為零。",
      "bullets": [
        {
          "head": "{{past:主磁場強度}}與質子選擇（考古必考數字與觀念）",
          "body": "• **磁場換算**：`1 Tesla = 10,000 Gauss`，地球表面磁場約 `0.5 Gauss`；因此臨床常用的 `1.5 Tesla` 主磁場約為=={{past:地球表面磁場的 30,000 倍}}==（@@陷阱選項會寫 15,000 倍@@）。\n• **淨磁矩（Mz）**：即使在 1.5 T 強磁場下，順向低能階（500,003）也只比逆向高能階（499,998）每百萬顆多 **5 個自旋（5 ppm）**，總和構成 Z 軸淨磁矩 Mz。\n• **元素選擇**：因人體含水極高，{{past:Proton（¹H）}} 是 MRI 最常使用的元素，但@@並非「唯一」可用元素@@（例如 ²³Na 鈉、¹³C、³¹P 也可做 MRI，只是含量太少較不常用）。",
          "exam": true
        },
        {
          "head": "共振激發與旋轉座標（Larmor Frequency）",
          "body": "在 1.5 T 磁場下，氫質子的拉莫爾共振頻率（Larmor frequency）為 ==63 MHz==。當外加同頻率的 ==90° RF pulse== 時，質子達成高能量（Mz → 0）與低亂度／高同調（My 最大）的激發態；隨後關掉 RF 並打開訊號接收器（receiver），記錄弛緩回歸過程的感應電流訊號。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "氫質子自旋小磁棒與 Larmor 共振頻率表",
      "subtitle": "為何一定要打 63 MHz 的電波？因為 1.5T 下氫原子核的專屬舞步就是 63 MHz",
      "source_ref": "PPT p.9, 13–14｜共筆 Part 2 p.26–28",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_12.jpg",
          "caption": "人體 70% 以上是水，每個水分子含兩個帶正電且會自轉的氫質子（proton），依安培右手定則形成無數微小的磁偶極（spin）。"
        },
        {
          "image": "lec_29_fig_13.jpg",
          "caption": "Larmor 頻率與旋磁比（Gyromagnetic ratio γ）：¹H 旋磁比為 ==42.58 MHz/T==，因此 1.5T × 42.58 ≈ ==63 MHz==（3T 則約 128 MHz）。"
        }
      ],
      "prose": "只有外加電波（RF pulse）頻率==剛好等於 Larmor 頻率（on resonance）==，氫質子才會吸收能量共振翻轉。當我們施加 90° RF 脈衝，原本沿 Z 軸的淨磁矩（Mz）會被翻倒至 XY 平面（My），所有小磁棒同時同相位齊步旋轉（coherence），並產生可被線圈偵測的感應電流！",
      "bullets": [
        {
          "head": "90° RF Pulse 關掉後的兩大同步現象",
          "body": "• **Z 軸恢復（T1 Relaxation）**：高能階質子把能量丟回周圍環境（lattice），Mz 慢慢長回來；恢復到原始 **63%（1 − e⁻¹）** 的時間叫 T1。\n• **XY 平面消散（T2 Relaxation）**：同相位質子互相干擾散開（dephasing），My 慢慢歸零；衰減到原始 **37%（e⁻¹）** 的時間叫 T2。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "90° RF 脈衝翻轉與 T1 弛緩（Spin-Lattice 能量交換）",
      "subtitle": "記熟「T1 = T_L（Lattice 環境能量交換）」，是恢復 63% 所需的時間",
      "source_ref": "PPT p.21, 25–26｜共筆 Part 2 p.28–29",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_14.jpg",
          "caption": "90° RF pulse 作用完成瞬間：低能階與高能階質子數相等使 Mz = 0，且 XY 平面相位完全同調聚集於 Y 軸（My）。"
        },
        {
          "image": "lec_29_fig_15.jpg",
          "caption": "T1 ＝ T_L（Spin-Lattice）：小磁矩把能量釋放給周圍大環境晶格（matrices），趨向最低能量狀態。"
        }
      ],
      "prose": "為什麼 **脂肪 T1 超短（250 ms，T1WI 超亮）** 而 **水 T1 超長（4,000 ms，T1WI 超暗）**？秘訣在於下一節的 **Molecular Tumbling Rate（分子翻轉速率）**：能量交換需要頻率門當戶對才能共振傳出去！",
      "bullets": [
        {
          "head": "T1WI 亮度口訣",
          "body": "「**T1 短者亮（脂肪 250 ms、Gd 顯影後），T1 長者暗（CSF/水 4,000 ms）**」。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "核心物理機制：T1 弛緩（恢復 63%）vs T2 弛緩（衰減至 37%）",
      "subtitle": "關掉 RF 脈衝的那一瞬間，T1 與 T2 是「同時啟動」的兩個獨立方向物理過程",
      "source_ref": "PPT p.25–30, 34, 37, 40｜考古 Q1, Q2, Q5, Q6, Q8, Q9, Q12",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_4.jpg",
          "caption": "T1 弛緩曲線（Spin-lattice energy exchange）：`Mz` 由 0 恢復至原始最大值的 ==`1 − e⁻¹ = 63%`== 所需時間稱為 **T1 time**。T1 時間越短，在相同重複時間（TR）下 Mz 恢復越多、訊號越強（如脂肪）。"
        },
        {
          "image": "lec_29_fig_6.jpg",
          "caption": "T2 弛緩曲線（Spin-spin incoherence）：XY 平面相位和（`My`）因質子間互相干擾而逐漸散開抵銷，衰減至起始值的 ==`e⁻¹ = 37%`==（即衰減掉 63%）所需時間稱為 **T2 time**。T2 時間越長，訊號殘留越多、越亮（如水）。"
        }
      ],
      "panel_title": "T1 vs T2 定義、同步性與 TR/TE 參數",
      "prose": "歷屆考古題幾乎每年都重複考 T1 與 T2 的精確文字定義、方向軸向以及兩者發生的時間先後順序，務必一字不差掌握：",
      "bullets": [
        {
          "head": "{{past:T1 弛緩}}（縱向弛緩／能量交換）",
          "body": "• **方向**：描述縱軸（Z 軸，Mz）恢復的行為，是自旋與周圍晶格環境（spin-lattice）交換能量的過程。\n• **定義**：Mz =={{past:恢復至最大縱向磁矩 63%}}== 所需的時間，稱為 **T1 time**（@@112-11/113-13 寫成 1/T1 time 為錯；舊題寫成 lose 63% 為錯@@）。\n• **訊號關係**：@@{{past:T1 越短 → T1WI 訊號越高}}@@（@@114-10 寫成 longer T1 higher signal 為錯@@）。",
          "exam": true
        },
        {
          "head": "{{past:T2 弛緩}}（橫向弛緩／相位分散）",
          "body": "• **方向**：描述橫向平面（{{past:Mxy 平面}}，非 Mxz）磁矩衰減的行為，由質子間自旋-自旋交互作用（{{past:spin-spin interaction}}）導致相位不同調（incoherence）。\n• **定義**：Mxy 衰減至 `37%` 所需時間稱為 **T2 time**；@@{{past:T2 越長 → T2WI 訊號越高}}@@。\n• **時序鐵律**：=={{past:T2 與 T1 同時開始}}==（兩者同時進行只是觀察方向不同，@@114-11 寫「T2 occurs after T1 completed」必錯@@）。",
          "exam": true
        },
        {
          "head": "可調影像參數（TR / TE）vs 不可調組織參數（T1 / T2）",
          "body": "• **T1 與 T2**：屬於物質／組織本身的固有物理常數，==無法由操作者在掃描序列中任意修改==。\n• **TR（Repetition Time）與 TE（Echo Time）**：是臨床醫師／放射師可以在掃描序列中調整的參數——調整 TR 主要控制 T1 對比（Short TR 得 T1WI），調整 TE 主要控制 T2 對比（Long TR + Long TE 得 T2WI）；另有修改式 T2 序列（如 FLAIR）可抑制純水高訊號以凸顯腦室旁病灶。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "T2 去相位消散（Incoherence）與各組織 T1 / T2 數值原表",
      "subtitle": "肌腱與蛋白質 T2 極短（黑），腦脊髓液 CSF T2 極長（2,000 ms，亮白）",
      "source_ref": "PPT p.28–29, 31｜共筆 Part 2 p.29–31",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_16.jpg",
          "caption": "XY 平面質子隨時間相位發散（Spin-spin incoherence），最終向量互相抵消歸零，T2 即衰減至原始訊號 37% 的時間。"
        },
        {
          "image": "lec_29_fig_17.jpg",
          "caption": "常見組織於 1.5T 之 T1 / T2 參考表：Water/CSF（T1 4000 / T2 2000 ms）、Fat（250 / 70 ms）、Gray matter（900 / 90 ms）、Muscle（900 / 50 ms）、Tendon（400 / 5 ms）、Ice（5000 / 0.001 ms）。"
        }
      ],
      "prose": "注意考題陷阱：「**冰（Ice）也是 H₂O，為什麼在 MRI 上全黑？**」因為冰塊裡的分子被凍住幾乎不動，T2 只有 **0.001 ms**（瞬間歸零）且 T1 長達 5,000 ms，根本還沒收訊號就沒訊號了！同樣地，皮質骨與肌腱含氫少且分子受限，T2 極短呈現黑色。",
      "bullets": [
        {
          "head": "T2WI 亮度口訣",
          "body": "「**T2 長者亮（純水／水腫／發炎／腫瘤多含水），T2 短者暗（肌腱、鈣化、骨頭、纖維化）**」。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "進階物理直覺：為什麼脂肪 T1 短，而水卻是 T1 長、T2 長？",
      "subtitle": "從「分子翻轉速率（Molecular Tumbling Rate）」理解共振交棒效率與質子環境均勻度",
      "source_ref": "PPT p.31–38｜考古 Q1, Q2, Q5, Q8, Q9",
      "fig_grid": false,
      "figures": [
        {
          "image": "lec_29_fig_5.jpg",
          "caption": "分子翻轉速率與 T1／T2 弛緩時間關係曲線：中間 `f₀`（Larmor frequency, 63 MHz）處能量交換最有效率、T1 時間達到波谷（脂肪所在處）；水分子極小、翻轉遠快於 63 MHz，因此 T1 長且因質子環境極均勻而擁有長 T2。"
        }
      ],
      "panel_title": "脂肪 vs 水的熱力學與頻率解釋",
      "prose": "為什麼脂肪在 T1WI 最亮（短 T1）、水在 T1WI 最暗（長 T1）卻在 T2WI 最亮（長 T2）？答案藏在分子的大小與運動速度裡：",
      "bullets": [
        {
          "head": "為什麼{{past:脂肪（Fat）的 T1 短}}？",
          "body": "脂肪屬於中大型分子，分子翻轉速度較慢，其天然分子運動頻率剛好@@{{past:接近 1.5 T 頻率（63 MHz）}}@@。頻率合拍使質子能輕易把能量交給周圍環境（resonance / energy exchange 效率極高），因此迅速回到 Z 軸 → **短 T1 → T1WI 呈現高訊號（亮）**；同時脂肪質子所處的局部磁場環境較不均勻（heterogeneous）、相位散得快，故 T2 較短。",
          "exam": true
        },
        {
          "head": "為什麼{{past:水（H₂O）T1 長且 T2 長}}？",
          "body": "• **水 T1 長（T1WI 暗）**：水是極小的分子，在體內高速翻滾，其天然運動頻率@@{{past:遠快於 63 MHz（too fast）}}@@，與環境頻率不合拍導致能量難以交出，回到 Z 軸很慢 → **長 T1**（舊題陷阱寫 too slow 為錯）。\n• **水 T2 長（T2WI 亮）**：自由水分子周圍的質子微環境極度均勻（{{past:homogenous environment}}），所有質子受到相同的磁場變化，因此能維持極高的相位同調性（{{past:high coherence}}）、相位散開得非常慢（decay slow） → **長 T2**。",
          "exam": true
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "分子翻轉速率（Molecular Tumbling Rate）物理直覺",
      "subtitle": "終於搞懂：為什麼大分子脂肪翻得慢剛好接近 63 MHz，反而 T1 最短？",
      "source_ref": "PPT p.33, 35–39｜共筆 Part 2 p.31–32",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_18.jpg",
          "caption": "分子翻轉速率（Tumbling rate）決定能量交換效率與質子磁場均勻度：翻太快（自由水）或太慢（大分子冰塊）都難以有效交換能量。"
        },
        {
          "image": "lec_29_fig_19.jpg",
          "caption": "核心物理曲線：T1 在翻轉速率接近 Larmor 頻率 f₀（中大型分子／脂肪）時達到最低值（傳能效率最高 → T1 最短）；T2 則隨分子越自由均勻（純水）一路單調上升！"
        }
      ],
      "prose": "把兩條機制一次貫通：**① 為什麼脂肪 T1 短？** 脂肪分子大、翻得慢，剛好跟 1.5T 的 63 MHz 接近，共振傳能超有效率 → 瞬間躺回 Z 軸 → T1 短（亮）；**② 為什麼水 T2 長？** 純水分子極小、飛速旋轉，周圍磁場超級均勻（homogeneous），質子不容易失速脫隊 → 高同調慢衰減 → T2 長（亮）！",
      "bullets": [
        {
          "head": "脂肪 T2 為何相對較短（70 ms vs 水 2000 ms）？",
          "body": "因為脂肪分子結構複雜異質（heterogeneous），質子間磁場微環境不一致，相位迅速分散（low coherence, fast decay）。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "MRI 顯影劑 Gadolinium（Gd）、T1 縮短機制與 DWI 簡介",
      "subtitle": "投影片紅線標記：7 個未成對電子帶來最強順磁性——為什麼 Gd 主要用在 T1WI？為什麼幾乎無急性腎毒性？",
      "source_ref": "PPT p.41–42｜共筆 p.35–38 考古 Q3, Q4, Q10, Q13, Q15",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_7.jpg",
          "caption": "{{prof:Gadolinium 釓（Gd）}}顯影劑原理：Gd 擁有 {{prof:7 個 unpaired electrons}}，具備強大磁矩與最強{{prof:順磁（paramagnetic）}}效果，能造成局部 {{prof:T1 shortening}}，使顯影劑累積的 hypervascular 腫瘤在 T1WI 顯影變亮。"
        },
        {
          "image": "lec_29_fig_8.jpg",
          "caption": "腦瘤 MRI 三序列判讀實例：左圖 **T1WI**（CSF 暗、腫瘤低訊號）；中圖 **T2WI**（CSF 亮、腫瘤周邊水腫大範圍發亮）；右圖 **T1WI + contrast (Gd)**（因腫瘤新生血管 hypervascular，Gd 累積縮短局部 T1 而在 T1WI 明顯亮起）。"
        }
      ],
      "panel_title": "Gd 顯影劑必考五大關鍵與 DWI",
      "prose": "與 CT 使用高原子序碘直接阻擋 X 光不同，MRI 顯影劑是藉由改變周圍水分子質子的磁性微環境來間接加速弛緩。",
      "bullets": [
        {
          "head": "{{past:Gadolinium（Gd）}}磁性與成像（112–114 連考）",
          "body": "1. **磁性本質**：含 {{prof:7 個未成對電子}}，具極強的 =={{past:順磁性（paramagnetic）}}==（@@113-16 陷阱寫成「逆磁性 diamagnetic」必錯@@）。\n2. **弛緩效應**：在臨床標準劑量下主要作用是@@{{past:縮短 T1 時間（shorten T1）}}@@，進而使組織在 T1WI 上訊號大幅升高（變亮）。\n3. **適用序列**：主要搭配 =={{past:T1-weighted image（T1WI）}}== 偵測血腦障壁破壞、富血管腫瘤或心肌延遲顯影（@@112-14 / 114-13 寫大多用於 T2WI 為錯@@）。",
          "exam": true
        },
        {
          "head": "Gd 安全性、NSF 與對比含碘顯影劑",
          "body": "臨床螯合態 Gd 顯影劑幾乎無局部刺激、急性過敏（皮膚癢、噁心）發生率==遠低於（much less than）== CT 含碘顯影劑（!!舊題寫成 slightly less 為錯!!），且無傳統含碘劑的急性腎病變毒性；但@@嚴重腎衰竭（eGFR < 30）患者長期追蹤需留意極罕見的腎因性全身纖維化（NSF, nephrogenic systemic fibrosis）@@。"
        },
        {
          "head": "{{past:DWI（擴散加權影像）}}",
          "body": "利用額外梯度磁場偵測水分子布朗運動自由擴散的方向與受限程度。在==急性腦梗塞（acute infarction）==發生細胞毒性水腫時，水分子自由移動受限，DWI 會呈現極早期的高訊號，對急性中風診斷極度敏感（Q15）。"
        }
      ]
    },
    {
      "layout": "narrative_figure",
      "title": "Radiology × AI 與歷史貢獻：AI 會取代放射線科醫師嗎？",
      "subtitle": "Hinton 2016 預言五年後取代放射科醫師——結果十年過去，為什麼美國放射科醫師反而供不應求？",
      "source_ref": "PPT p.43–48｜考古 Part 1 Q2/Q15 & Part 2 Q4/Q11",
      "fig_pos": "right",
      "figures": [
        {
          "image": "lec_29_fig_9.jpg",
          "caption": "吳銘庭醫師名言：**AI-able Radiologist 會取代 Dis-AI-able Radiologist**——善用人工智慧工具的醫師將取代拒絕 AI 的醫師，而非 AI 直接取代醫師。"
        }
      ],
      "prose": "深度學習教父 Geoffrey Hinton 在 2016 年曾斷言「應該立刻停止訓練放射科醫師，五年內深度學習就會做得更好」。但事實證明：2015–2019 年美國執業放射科醫師人數反而成長約 7% 且預期未來十年仍面臨人力短缺。",
      "bullets": [
        {
          "head": "臨床 AI 的真實落地現況",
          "body": "截至 2021 年僅約 80 項 FDA 核准演算法、僅約 40 項實際臨床使用，且僅約 11% 放射科醫師在臨床判讀使用 AI。目前 AI 最穩健的貢獻在於==影像品質提升（降噪加速）與工作流程優化（non-interpretation application）==，而非獨立取代綜合診斷與醫病溝通。"
        },
        {
          "head": "{{past:MRI 諾貝爾獎歷史小考點}}（113-16 & 舊題）",
          "body": "MRI 與核磁共振（NMR）領域累積產生的諾貝爾獎得主（Rabi, Bloch, Purcell, Ernst, Wüthrich, Lauterbur, Mansfield 等）人數，==多於 X-ray、CT 與超音波得主數目的總和==！此敘述在考古題中為「正確」選項。"
        }
      ]
    },
    {
      "layout": "figure_study",
      "title": "MRI 全流程總整理與 AI 賦能放射科未來",
      "subtitle": "「AI 不會取代放射科醫師，而是會用 AI 的醫師取代不會用 AI 的醫師！」",
      "source_ref": "PPT p.40–48｜共筆 Part 2 p.32–33",
      "fig_grid": true,
      "figures": [
        {
          "image": "lec_29_fig_20.jpg",
          "caption": "MRI 物理四句總結（PPT p.40）：RF 脈衝將系統推向高能低熵 → T1 趨向最低能量、T2 趨向最大亂度 → T1WI/T2WI 分別突顯組織間 T1/T2 差異。"
        },
        {
          "image": "lec_29_fig_21.jpg",
          "caption": "AI 在放射醫學全工作流的應用：不只是影像判讀，還大幅優化開單決策、排程、影像加速與降噪重建、自動量化分割與報告結構化。"
        }
      ],
      "prose": "2016 年深度學習教父 Geoffrey Hinton 曾預言「5 年內停止訓練放射科醫師」，結果 2015–2019 美國放射科醫師人數反而逆勢成長 **7%** 且依然缺工！原因在於放射科醫師不只是「找陰影的機器」，而是整合臨床問題、物理限制與病人價值的 **Real Intelligence**。",
      "bullets": [
        {
          "head": "Gadolinium（Gd，釓）顯影劑補充",
          "body": "Gd 擁有 **7 個未成對電子**，具極強順磁性，顯著==縮短周圍氫質子 T1 時間== → 在 ==T1WI 上變亮==（用來偵測多血管腫瘤與心肌疤痕 LGE！）。"
        }
      ]
    },
    {
      "layout": "clinical_takeaways",
      "title": "考前最終檢核與記憶錨點",
      "subtitle": "20260906-2 MRI 物理與 AI 角色核心濃縮",
      "source_ref": "PPT p.1–48 ＆ Part 2 考古題總整",
      "take_homes": [
        {
          "head": "1. T1 vs T2 弛緩必背定義與同步性",
          "body": "T1 = Z 軸 Mz ==恢復至 63%== 所需時間（@@spin-lattice，趨向最低能量@@）；T2 = XY 平面 Mxy ==衰減至 37%== 所需時間（@@spin-spin，趨向最大亂度@@）。==T1 與 T2 同時開始發生==！",
          "exam": true
        },
        {
          "head": "2. 脂肪 vs 水的 T1/T2 與訊號表現",
          "body": "脂肪翻轉率接近 @@63 MHz@@ → ==短 T1 → T1WI 亮==；水分子太小翻轉@@遠快於 63 MHz@@ → ==長 T1（T1WI 暗）==，且質子環境均勻 → @@長 T2（T2WI 亮，對腦水腫最敏感）@@。",
          "exam": false
        },
        {
          "head": "3. Gadolinium（Gd）顯影劑三鐵律",
          "body": "7 個未成對電子 → ==強順磁性（paramagnetic）==；==縮短 T1 時間==；主要用於 @@T1WI@@；過敏遠少於含碘顯影劑（極少長期腎衰竭引發 NSF）。",
          "exam": true
        },
        {
          "head": "4. 磁場、元素、參數與 DWI",
          "body": "1.5 T = 地磁 @@30,000 倍@@；==Proton 最常用但非唯一==；@@TR/TE 可調、T1/T2 不可調@@；DWI 抓水分子擴散受限（急性梗塞）；MRI/NMR 諾貝爾獎得主多於 X-ray+CT+超音波總和。",
          "exam": false
        }
      ],
      "mnemonic_title": "高頻記憶錨點與口訣",
      "mnemonics": "• **T1/T2 熱力學口訣**：「**T1 回 Z 找低能（63%），T2 散 XY 找亂度（37%）；兩者同時起跑，別被先後順序騙！**」\n• **亮暗秒殺口訣**：「**T1 短者亮（脂肪、Gd）、T2 長者亮（純水、水腫）；水在 T1 暗、T2 亮**」。\n• **脂肪 vs 水頻率口訣**：「**脂肪慢舞合拍 63 MHz（T1 短）；水分子過動轉太快（T1 長）、環境單純相位久（T2 長）**」。\n• **顯影劑對比**：「**CT 碘看原子序（雙升 SNR/CNR）；MRI 釓看順磁（縮短 T1 亮 T1WI）**」。"
    }
  ],
  "quizzes": [
    {
      "year": "114-15",
      "stem": "About MRI, which is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "1.5 Tesla is about 30000 field strength of the earth surface",
          "correct": false,
          "explain": "正確敘述。1.5 T = 15,000 Gauss，約為地球表面磁場（0.5 Gauss）的 30,000 倍。"
        },
        {
          "label": "(B)",
          "text": "Proton is the only element that can be used for MRI",
          "correct": true,
          "explain": "正確（本題選非）。氫質子（Proton）因在人體水分中含量最高而最常使用，但「並非唯一」元素，其他具奇數核子之原子（如 ²³Na、³¹P、¹³C）亦可進行 MRI 造影。"
        },
        {
          "label": "(C)",
          "text": "TR and TE are the parameters that we can adjust in the imaging sequence",
          "correct": false,
          "explain": "正確敘述。TR（Repetition Time）與 TE（Echo Time）皆為操作者可在脈衝序列中調整以改變影像加權對比的參數。"
        },
        {
          "label": "(D)",
          "text": "T1 and T2 are the parameters of the material that we cannot adjust in the imaging sequence.",
          "correct": false,
          "explain": "正確敘述。T1 與 T2 是各種生物組織本身的固有物理弛緩特性，無法在序列介面隨意更改。"
        }
      ],
      "takeaway": "Proton 是「最常用」元素，不是「唯一」元素；TR/TE 可調，T1/T2 為組織固有常數不可調。"
    },
    {
      "year": "114-13、112-14",
      "stem": "What about the mechanism of contrast medium of MRI is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "MRI contrast agent is almost of Gadolinium-based.",
          "correct": false,
          "explain": "正確敘述。臨床 MRI 顯影劑幾乎皆以釓（Gadolinium, Gd）螯合物為主。"
        },
        {
          "label": "(B)",
          "text": "Gadolinium has very strong paramagnetic effect.",
          "correct": false,
          "explain": "正確敘述。Gd 擁有 7 個未成對電子，具備極強的順磁性（paramagnetic）。"
        },
        {
          "label": "(C)",
          "text": "Gadolinium-contrast agent has side effect of acute skin allergy, nausea… but much less as Iodine-based CT contrast agent.",
          "correct": false,
          "explain": "正確敘述。Gd 顯影劑仍有極低機率出現噁心或皮膚過敏，但發生率遠低於含碘 CT 顯影劑。"
        },
        {
          "label": "(D)",
          "text": "Most of the MRI contrast agent are for T2 weighted-image.",
          "correct": true,
          "explain": "正確（本題選非）。Gd 的核心作用是「縮短 T1 弛緩時間」，讓顯影劑聚集處在 T1WI 呈現高訊號變亮，因此主要用於 **T1-weighted image（T1WI）**，而非 T2WI。"
        }
      ],
      "takeaway": "Gd 顯影劑：強順磁性（paramagnetic）→ 縮短 T1 → 主要用於 **T1WI**！"
    },
    {
      "year": "114-11",
      "stem": "About T2 relaxation, which one is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "It describes the decay behaviors of magnetic moment in transverse (Mxy) plane",
          "correct": false,
          "explain": "正確敘述。T2 描述橫向 Mxy 平面相位失去同調而衰減的行為。"
        },
        {
          "label": "(B)",
          "text": "It depends on spin-spin interaction, protons in similar environment, such as H2O, have better coherence and longer decay time",
          "correct": false,
          "explain": "正確敘述。純水質子環境極為均勻，spin-spin coherence 維持久、T2 較長。"
        },
        {
          "label": "(C)",
          "text": "T2 relaxation occurs after T1 relaxation completed.",
          "correct": true,
          "explain": "正確（本題選非）。90° RF 脈衝一關掉，**T1 弛緩與 T2 弛緩在「同一時間」同時啟動**，只是前者看 Z 軸能量恢復、後者看 XY 平面相位散失，絕非等 T1 做完才開始 T2！"
        },
        {
          "label": "(D)",
          "text": "Pure water has the most homogenous environment for proton resonance. There is a modified T2 weighted sequence to reduce the high signal intensity from the water on T2WI to improve the detection of pathology",
          "correct": false,
          "explain": "正確敘述。例如 FLAIR 序列即為改良式 T2 加權序列，抑制純水（CSF）亮訊號以凸顯腦室旁水腫與病灶。"
        }
      ],
      "takeaway": "T2 與 T1 「同時開始進行」，不是等 T1 完成後才發生！"
    },
    {
      "year": "114-10",
      "stem": "About MR T1 relaxation, which is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "The time needs to recover 63% of maximal longitudinal magnetic moment is called T1 time.",
          "correct": false,
          "explain": "正確敘述。T1 time 定義即為 Mz 恢復至原始最大值的 63%（1 − e⁻¹）所需時間。"
        },
        {
          "label": "(B)",
          "text": "Those have longer T1 time has higher signal intensity on T1WI",
          "correct": true,
          "explain": "正確（本題選非）。T1 時間「越短」的組織（如脂肪），在 TR 間隔內恢復得越快、訊號「越高（越亮）」；T1 越長者（如純水）恢復慢，在 T1WI 反而是低訊號（暗）。"
        },
        {
          "label": "(C)",
          "text": "Change of TR can affect the T1 contrast of image",
          "correct": false,
          "explain": "正確敘述。縮短或調整 TR（Repetition Time）可直接調控 T1 權重對比。"
        },
        {
          "label": "(D)",
          "text": "Adipose has shorter T1 due to having similar resonance frequency with main magnet (63M Hz)",
          "correct": false,
          "explain": "正確敘述。脂肪分子翻轉頻率接近 63 MHz，能量交換效率高而具有短 T1。"
        }
      ],
      "takeaway": "T1 越短 → T1WI 越亮（脂肪）；T1 越長 → T1WI 越暗（水）。"
    },
    {
      "year": "113-16",
      "stem": "About MRI, which is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "T2WI is sensitive to presence of water in tissue",
          "correct": false,
          "explain": "正確敘述。水具長 T2，在 T2WI 上非常明亮，適合偵測水腫與發炎。"
        },
        {
          "label": "(B)",
          "text": "MRI contrast agent is almost of Gadolinium-based, which has strong diamagnetic effect",
          "correct": true,
          "explain": "正確（本題選非）。Gadolinium 具有 7 個未成對電子，展現的是極強的「**順磁性（paramagnetic）**」，而非逆磁性（diamagnetic）。"
        },
        {
          "label": "(C)",
          "text": "Proton is the main element to be used for MRI",
          "correct": false,
          "explain": "正確敘述。題目寫 main element（主要元素，非唯一），完全正確。"
        },
        {
          "label": "(D)",
          "text": "Nobel prize winners by MRI are more than the sum of by X-ray, CT and ultrasound.",
          "correct": false,
          "explain": "正確敘述。MRI 與 NMR 相關領域累積諾貝爾獎得主確實多於 X 光、CT 與超音波之總和。"
        }
      ],
      "takeaway": "認清字眼陷阱：Gadolinium 是 **paramagnetic（順磁性）**，不是 diamagnetic（逆磁性）。"
    },
    {
      "year": "113-14、112-12",
      "stem": "About T2 relaxation, which one is wrong?（註：本題 112/113 原題四選項敘述皆正確，為全對／送分題）",
      "options": [
        {
          "label": "(A)",
          "text": "It depends on spin-spin interaction, protons in similar environment, such as H2O, have better coherence and longer T2 time.",
          "correct": true,
          "explain": "本題為全對題。敘述完全正確：T2 依賴自旋-自旋交互作用，像純水這種環境均勻的質子能維持較佳相位同調性，因此 T2 時間較長。"
        },
        {
          "label": "(B)",
          "text": "It describes the decay behaviors of magnetic moment in transverse (MXY) plane.",
          "correct": true,
          "explain": "敘述完全正確：T2 描述橫向 Mxy 平面上的磁矩衰減行為。"
        },
        {
          "label": "(C)",
          "text": "T2 relaxation occurs at the same time of T1 relaxation starts.",
          "correct": true,
          "explain": "敘述完全正確：T2 弛緩在 T1 弛緩開始的同一時間發生。"
        },
        {
          "label": "(D)",
          "text": "Water in the 3.0 T magnetic field has long T2 time, therefore has higher signal intensity of T2WI.",
          "correct": true,
          "explain": "敘述完全正確：即使在 3.0 T 磁場下，水依然具有較長 T2 時間並在 T2WI 呈現高訊號。"
        }
      ],
      "takeaway": "本題四選項皆為 T2 弛緩的標準正確敘述（當年公告全對），可當成 T2 完整定義清單背誦。"
    },
    {
      "year": "113-13、112-11",
      "stem": "About MR T1 relaxation, which is wrong?",
      "options": [
        {
          "label": "(A)",
          "text": "The time needs to recover 63% of maximal longitudinal magnetic moment is called 1/T1 time.",
          "correct": true,
          "explain": "正確（本題選非）。恢復至最大縱向磁矩（Mz）63% 所需的時間就稱為「**T1 time**」，而非它的倒數 `1/T1 time`。"
        },
        {
          "label": "(B)",
          "text": "Those have shorter T1 time has higher signal intensity in T1WI.",
          "correct": false,
          "explain": "正確敘述。T1 越短者在 T1WI 訊號越亮。"
        },
        {
          "label": "(C)",
          "text": "Adipose has shorter T1 due to having similar resonance frequency with main magnet (63 MHz).",
          "correct": false,
          "explain": "正確敘述。脂肪分子翻轉頻率貼近 63 MHz。"
        },
        {
          "label": "(D)",
          "text": "Water has longer T1 because its resonance frequency is too fast as compared to 63 MHz.",
          "correct": false,
          "explain": "正確敘述。水分子極小、翻轉過快（too fast），難以與 63 MHz 共振交出能量，故 T1 長。"
        }
      ],
      "takeaway": "Mz 恢復 63% 的時間叫 **T1 time**（不是 1/T1 time）；水是轉「太快（too fast）」導致長 T1。"
    },
    {
      "year": "111 級以前（T1 定義）",
      "stem": "About T1 relaxation, which is CORRECT?",
      "options": [
        {
          "label": "(A)",
          "text": "Those have longer T1 time has shorter signal intensity on T1WI.",
          "correct": true,
          "explain": "正確（應理解為 lower signal intensity）。相比其餘三個明顯物理錯誤選項，本項為當年唯一正確答案。"
        },
        {
          "label": "(B)",
          "text": "The time needs to lose 63% of the maximal longitudinal magnetic moment is called T1 time.",
          "correct": false,
          "explain": "T1 是縱向磁矩「恢復（recover）63%」的時間，不是失去（lose）63%。"
        },
        {
          "label": "(C)",
          "text": "Adipose has longer T1 due to having similar resonance frequency with main magnet (63MHz).",
          "correct": false,
          "explain": "脂肪頻率接近 63 MHz 易交換能量，因此 T1 應為「較短（shorter）」。"
        },
        {
          "label": "(D)",
          "text": "Water has shorter T1 because its resonance frequency is too slow as compared to 63 MHz.",
          "correct": false,
          "explain": "水分子頻率是「太快（too fast）」而非太慢，且因此造成「長（longer）T1」。"
        }
      ],
      "takeaway": "T1 = recover 63%（非 lose）；脂肪頻率合拍 → 短 T1；水轉太快 → 長 T1。"
    },
    {
      "year": "111 級以前（T2 定義）",
      "stem": "About T2 relaxation, which one is CORRECT?",
      "options": [
        {
          "label": "(A)",
          "text": "It describes the recovery behaviors of magnetic moment in transverse (Mxz) plane.",
          "correct": false,
          "explain": "錯兩處：T2 描述的是「衰減（decay）」而非恢復，且平面為「Mxy」而非 Mxz。"
        },
        {
          "label": "(B)",
          "text": "It depends on spin-spin interaction, protons in similar environment, such as H2O, have better coherence and shorter T2 time.",
          "correct": false,
          "explain": "相近均勻環境的質子同調性高，相位不易散失，因此 T2 時間應「較長（longer）」。"
        },
        {
          "label": "(C)",
          "text": "T2 relaxation occurs after T1 relaxation completed.",
          "correct": false,
          "explain": "T2 與 T1 是同時進行的。"
        },
        {
          "label": "(D)",
          "text": "Those materials have long T2 time usually have higher signal intensity on T2WI.",
          "correct": true,
          "explain": "正確。T2 時間越長代表橫向訊號衰減越慢，在 T2WI 上呈現較高的亮度訊號。"
        }
      ],
      "takeaway": "T2 = Mxy 平面衰減（decay）、水有長 T2 → T2WI 亮。"
    },
    {
      "year": "111 級以前（Gd 機制與 NSF）",
      "stem": "What about the mechanism of contrast medium of MRI is CORRECT?",
      "options": [
        {
          "label": "(A)",
          "text": "Gadolinium has strong paramagnetic effect.",
          "correct": true,
          "explain": "正確。Gd 具 7 個未成對電子，有極強的順磁性（paramagnetic）效果。"
        },
        {
          "label": "(B)",
          "text": "Gadolinium-contrast agent has side effect of acute skin allergy, nausea… with slightly less frequent to Iodine-based CT contrast agent.",
          "correct": false,
          "explain": "發生率並非「略低（slightly less）」，而是「遠低於（much less）」含碘顯影劑。"
        },
        {
          "label": "(C)",
          "text": "Most of the MR contrast agents are used for both T1- and T2-weighted-image.",
          "correct": false,
          "explain": "Gd 顯影劑主要縮短 T1 並用於 T1WI 判讀，而非兩者並重。"
        },
        {
          "label": "(D)",
          "text": "Gadolinium-based contrast agent can cause NSF (nephrogenic systemic fibrosis) in long term follow-up.",
          "correct": false,
          "explain": "在一般病人幾乎沒有毒性，僅於極嚴重腎衰竭患者長期風險需留意；在當年吳醫師授課標準題庫中以 (A) 為核心正解（共筆註記選項 (B)(D) 依「幾乎無副作用與腎毒性」排除）。"
        }
      ],
      "takeaway": "單選題遇到「Gadolinium has strong paramagnetic effect」為最穩固正解。"
    },
    {
      "year": "111 級以前（MRI 綜合）",
      "stem": "About MRI, which is CORRECT?",
      "options": [
        {
          "label": "(A)",
          "text": "T2WI is sensitive to presence of lipid in extracellular space, but not intracellular space.",
          "correct": false,
          "explain": "T2WI 主要對「水（water）」敏感，並非區分胞內外脂質。"
        },
        {
          "label": "(B)",
          "text": "Number of Nobel prize winners by NMR and MRI are more than the sum of those by X-ray, CT and ultrasound.",
          "correct": true,
          "explain": "正確。NMR 與 MRI 相關科學家獲得的諾貝爾獎人數確實超過 X 光、CT 與超音波之總和。"
        },
        {
          "label": "(C)",
          "text": "1.5 Tesla is about 15000 field strength of the earth surface.",
          "correct": false,
          "explain": "1.5 T = 15,000 Gauss，地磁約 0.5 Gauss，故應為地磁的 **30,000 倍**。"
        },
        {
          "label": "(D)",
          "text": "proton is the only element can be used for MRI.",
          "correct": false,
          "explain": "Proton 僅是最常用元素，並非唯一可用元素。"
        }
      ],
      "takeaway": "1.5 T = 15,000 Gauss = 地磁 30,000 倍；MRI/NMR 諾貝爾獎得主極多。"
    },
    {
      "year": "111 級以前（Mxy 弛緩）",
      "stem": "Which one mainly describes the spin relaxation behaviors on Mxy?",
      "options": [
        {
          "label": "(A)",
          "text": "T2",
          "correct": true,
          "explain": "正確。T2 弛緩專門描述橫向（Mxy）平面磁矩因 spin-spin 去相位而衰減的過程（T1 則描述 Z 軸 Mz）。"
        },
        {
          "label": "(B)",
          "text": "T1",
          "correct": false,
          "explain": "T1 描述縱向 Z 軸（Mz）的能量恢復行為。"
        },
        {
          "label": "(C)",
          "text": "T1 + contrast medium",
          "correct": false,
          "explain": "仍屬縱向 T1 弛緩與造影劑縮短 T1 之表現。"
        },
        {
          "label": "(D)",
          "text": "90 RF pulse",
          "correct": false,
          "explain": "90° RF pulse 是將 Mz 翻轉至 XY 平面並激發相位聚集的輸入脈衝，而非弛緩過程本身。"
        }
      ],
      "takeaway": "口訣：T1 看 Mz（縱向能量恢復）；T2 看 Mxy（橫向相位散失）。"
    },
    {
      "year": "111 級以前（Gd 對血液作用）",
      "stem": "What is the effect of most MR contrast agent in the blood?",
      "options": [
        {
          "label": "(A)",
          "text": "Prolong T1 time",
          "correct": false,
          "explain": "順磁性的 Gd 會加速能量交換，使 T1 縮短而非延長。"
        },
        {
          "label": "(B)",
          "text": "Prolong T2 time",
          "correct": false,
          "explain": "顯影劑不會延長 T2 時間。"
        },
        {
          "label": "(C)",
          "text": "Shorten T1 time",
          "correct": true,
          "explain": "正確。Gadolinium 縮短局部質子的 T1 時間，讓血管與高灌流病灶在 T1WI 呈現高訊號變亮。"
        },
        {
          "label": "(D)",
          "text": "Shorten T2 time",
          "correct": false,
          "explain": "臨床常規濃度的 Gd 顯影劑主要運用其「縮短 T1」效應來增強 T1WI 對比。"
        }
      ],
      "takeaway": "Gd 顯影劑最重要生理效應：Shorten T1 time → T1WI 更亮。"
    },
    {
      "year": "111 級以前（腦水腫選擇）",
      "stem": "Which image is most sensitive to brain edema?",
      "options": [
        {
          "label": "(A)",
          "text": "MRI, T1 weighted image with fat saturation.",
          "correct": false,
          "explain": "T1WI 中水分呈現低訊號，對單純水腫的對比敏感度遠不如 T2WI。"
        },
        {
          "label": "(B)",
          "text": "CT, post contrast enhancement.",
          "correct": false,
          "explain": "CT 對早期輕微腦水腫與軟組織水含量差異的敏感度遠遜於 MRI。"
        },
        {
          "label": "(C)",
          "text": "MRI, T1 with contrast enhancement.",
          "correct": false,
          "explain": "T1+C 主要抓血腦障壁破壞處的顯影強化，抓周圍純水腫仍以 T2WI 最佳。"
        },
        {
          "label": "(D)",
          "text": "MRI, T2 weight image without contrast enhancement.",
          "correct": true,
          "explain": "正確。腦水腫富含自由水，具極長 T2 時間，在不需打顯影劑的 T2WI 上即會呈現顯著高訊號亮區。"
        }
      ],
      "takeaway": "抓水腫（edema）看水含量 → 不需打顯影劑的 **T2WI** 最敏感！"
    },
    {
      "year": "111 級以前（DWI 應用）",
      "stem": "About MRI, which is WRONG?",
      "options": [
        {
          "label": "(A)",
          "text": "T2WI is sensitive to presence of water in tissue.",
          "correct": false,
          "explain": "正確敘述。"
        },
        {
          "label": "(B)",
          "text": "1.5 Tesla is about 30000 field strengths of the earth surface.",
          "correct": false,
          "explain": "正確敘述。"
        },
        {
          "label": "(C)",
          "text": "Proton is the most often element to be used for MRI.",
          "correct": false,
          "explain": "正確敘述。"
        },
        {
          "label": "(D)",
          "text": "DWI is sensitive to which direction of water can freely move.",
          "correct": true,
          "explain": "正確（本題選非，依 112 級共筆參考整理）。DWI（擴散加權影像）主要反映水分子布朗運動「受限程度（restricted diffusion）」，在急性梗塞水腫流動受限時呈現高訊號；而偵測水分子擴散「方向性（白質神經束走向）」的是擴散張量影像 DTI（Diffusion Tensor Imaging）。"
        }
      ],
      "takeaway": "DWI 偵測水分子擴散受限（急性梗塞變亮）；DTI 才特別追蹤擴散「方向」。"
    }
  ]
};
