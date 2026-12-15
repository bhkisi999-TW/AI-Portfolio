/*
 * 能力方向（依已完成作品內容整理）
 * ------------------------------------------------------------
 * 每一項能力都必須有 evidence（出處），指向 data/works.js 裡實際存在的作品 id。
 * 出處作品不存在時，該能力會自動隱藏，避免出現沒有作品佐證的能力。
 *
 * 欄位：
 *   id        英數 id
 *   icon      圖示：grid / search / scale / coins / gantt / cycle / pen / spark / flow / table / cloud
 *   title     能力名稱
 *   summary   一句話說明
 *   points    具體展現（2–3 點，只寫作品中確實有的內容）
 *   evidence  出處：[{ "work": "作品 id", "note": "對應章節或檔案" }]
 *
 * method：從作品整理出的工作流程（同樣需要 evidence）
 */
window.PORTFOLIO_CAPABILITIES = [
  {
    "id": "business-model",
    "icon": "grid",
    "title": "商業模式分析",
    "summary": "用商業模式九宮格拆解餐飲品牌，看清客群、價值與獲利結構。",
    "points": [
      "以九宮格分析連鎖加盟門市的九個構面",
      "以 BMC 為核心建構自有鍋貼店的商業模式",
      "依時間與價格敏感度描繪客群輪廓"
    ],
    "evidence": [
      { "work": "hedeng-bmc-taipei", "note": "禾燈鍋貼九宮格" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案簡報" }
    ]
  },
  {
    "id": "needs-analysis",
    "icon": "search",
    "title": "需求分析與目標設定",
    "summary": "從顧客痛點與營運挑戰出發，界定要解決的問題與可衡量的目標。",
    "points": [
      "SWOT 分析，並說明分析結果如何影響決策",
      "以 SMART 原則設定活動目標",
      "從「外送悶軟」與「尖峰久候」痛點推導價值主張"
    ],
    "evidence": [
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫書第 1、3、4 章" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案簡報" },
      { "work": "baihai-ai-workflow-prd", "note": "排班管理需求對齊" }
    ]
  },
  {
    "id": "decision-making",
    "icon": "scale",
    "title": "方案評估與決策",
    "summary": "以加權評分、比較表與取捨分析，把選擇變成可說明的判斷。",
    "points": [
      "三種創意主題以五個構面加權評分後選定",
      "比較兩處候選場址的租金、人流與法規條件",
      "分析透氣紙盒與一般 PP 盒的成本與品質取捨"
    ],
    "evidence": [
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫書第 5、7、12 章" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案簡報" },
      { "work": "baihai-ai-workflow-prd", "note": "A／B／C 方案比較與決策" }
    ]
  },
  {
    "id": "budgeting",
    "icon": "coins",
    "title": "財務規劃與成本分析",
    "summary": "從單份成本、損平點到募資需求，評估投入是否合理。",
    "points": [
      "編列三種預算方案並試算營業機會成本",
      "拆解平價版與品質版的單份直接成本，試算損平點",
      "整理募資需求與資金用途清單"
    ],
    "evidence": [
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫書第 6、12 章" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案簡報" }
    ]
  },
  {
    "id": "project-risk",
    "icon": "gantt",
    "title": "專案管理與風險控管",
    "summary": "把計畫拆解為可追蹤的工作，並事先規劃風險與應變。",
    "points": [
      "WBS、八週甘特圖、RACI 責任矩陣與 30 天關鍵路徑",
      "5×5 風險矩陣，登錄 8 項風險並規劃預防與應變",
      "以食材價格與外送抽成做財務敏感度壓力測試"
    ],
    "evidence": [
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫書第 13、14 章" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案簡報" }
    ]
  },
  {
    "id": "kpi-pdca",
    "icon": "cycle",
    "title": "成效評估與持續改善",
    "summary": "事先定義成功標準，讓結果能被檢核、回饋到下一次。",
    "points": [
      "從參與、體驗、認知、財務、後續管理五個構面設定 KPI",
      "設計活動後問卷",
      "以 PDCA 規劃後續改善與 2027 年管理展望"
    ],
    "evidence": [{ "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫書第 15 章、簡報" }]
  },
  {
    "id": "brand-identity",
    "icon": "pen",
    "title": "品牌識別與視覺延伸",
    "summary": "從 Logo 出發，把品牌形象延伸到宣傳圖與實際應用場景。",
    "points": [
      "設計居酒屋品牌 Logo（扇形外框結合鍋貼褶紋）",
      "製作招牌、啤酒杯、服裝三款動態品牌樣張",
      "製作開幕行銷海報、餐點宣傳圖與兩款尾牙活動主視覺"
    ],
    "evidence": [
      { "work": "wasen-izakaya-brand", "note": "和煎品牌視覺" },
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙主視覺" }
    ]
  },
  {
    "id": "ai-multiformat",
    "icon": "spark",
    "title": "AI 協作與多格式產出",
    "summary": "運用 AI 工具，把想法延伸成文件、圖像、簡報、音訊與影片。",
    "points": [
      "ChatGPT：企畫書、商業模式九宮格、Logo 與品牌樣張",
      "Gemini Notebook：尾牙簡報、16 頁募資簡報與約 17 分鐘 Podcast",
      "ChatGPT、Claude、Google Flow、Google Vids：從腳本、分鏡到成片的品牌短影音"
    ],
    "evidence": [
      { "work": "jinyuanbao-year-end-party-2026", "note": "尾牙企畫" },
      { "work": "dumpling-shop-startup-pitch", "note": "募資提案" },
      { "work": "wasen-izakaya-brand", "note": "和煎品牌" },
      { "work": "lixianchong-product-ad", "note": "理線充短影音" }
    ]
  },
  {
    "id": "workflow-automation",
    "icon": "flow",
    "title": "AI 工作流與自動化串接",
    "summary": "把多個 AI 步驟和日常工具串成流程，讓內容從產生到發布自動完成。",
    "points": [
      "用 Google Opal 串接文案生成、圖片指令與出圖的多步驟工作流",
      "用 Make 串連 Google 試算表、Facebook 粉專與 Gmail，自動發文並回寫狀態",
      "用 VBA 一鍵產出報表，並用 Apps Script 觸發器每晚自動寄送缺料通知",
      "用 n8n 串接 LINE、Google 試算表與 Gemini，做出缺料通知、自動發文與每日評論報告"
    ],
    "evidence": [
      { "work": "ai-social-auto-post", "note": "社群貼文自動發布" },
      { "work": "goutie-cloud-automation", "note": "VBA 巨集與缺料通知" },
      { "work": "n8n-ops-automation", "note": "n8n 營運自動化與 LINE 個人助理" }
    ]
  },
  {
    "id": "data-architecture",
    "icon": "table",
    "title": "營運資料架構設計",
    "summary": "設計能被自動化使用的資料表，讓成本、庫存與毛利自動算出來。",
    "points": [
      "設定選單集中管理下拉選項，主檔轉成表格後自動延伸",
      "用配方 BOM 換算商品成本與庫存消耗，內用、外帶分開計算",
      "儀表板年月日連動篩選，指標以公式與動態陣列即時更新"
    ],
    "evidence": [
      { "work": "goutie-excel-data-system", "note": "鍋貼店 Excel 營運系統" },
      { "work": "goutie-scheduling-sheet", "note": "智慧排班試算表" }
    ]
  },
  {
    "id": "cloud-dashboard",
    "icon": "cloud",
    "title": "雲端儀表板與前後端串接",
    "summary": "把試算表當作資料庫，做成用手機也能看、還能寫回資料的網頁。",
    "points": [
      "把 Excel 轉成 Google 試算表，並修正公式相容性",
      "Apps Script 後端讀寫資料，網頁前端呈現指標、圖表與庫存監控",
      "「新增銷售」表單送出後直接寫回試算表"
    ],
    "evidence": [
      { "work": "goutie-cloud-automation", "note": "雲端銷售與庫存儀表板" },
      { "work": "goutie-staff-scheduling-web", "note": "員工自助排班網頁" }
    ]
  },
  {
    "id": "usability-iteration",
    "icon": "cycle",
    "title": "可用性測試與原型迭代",
    "summary": "用 AI 人設模擬使用者找出卡點，依證據決定改不改，再用原型驗證。",
    "points": [
      "三位 AI 人設依任務操作，整理出 14 個卡點，只記錄行為證據",
      "逐條審核改善建議：採用 4、修改 8、不採用 2，並寫下理由",
      "用 Figma Make 生成可互動原型，二次重測 20 項並標註未測到的部分"
    ],
    "evidence": [
      { "work": "ux-persona-usability-testing", "note": "排班系統卡點紀錄與原型" }
    ]
  },
  {
    "id": "workflow-prd",
    "icon": "flow",
    "title": "AI 工作流設計與 PRD 規格",
    "summary": "把選定的方案畫成工作流，再寫成工程師能依循的規格文件。",
    "points": [
      "用泳道圖畫出 5 個角色的 AI 工作流，從初版補到完成版 v4.0，包含例外路徑",
      "區分哪些步驟交給 AI、哪些交給固定規則檢查",
      "整理 10 項功能、9 個驗收情境的 PRD，並把 18 項未決定的事項標為待確認"
    ],
    "evidence": [
      { "work": "baihai-ai-workflow-prd", "note": "泳道圖與 PRD v0.1" }
    ]
  },
  {
    "id": "agent-integration",
    "icon": "spark",
    "title": "AI Agent 與跨服務整合",
    "summary": "用 AI Agent 把 LINE、試算表、行事曆與搜尋串在一起，依指令自動分流處理。",
    "points": [
      "訊息進來後由 Gemini 判斷類型，分流到筆記、行事曆、新聞與聊天",
      "AI Agent 搭配記憶保留最近 8 則對話，並能依被引用的訊息回答",
      "時間不明確時不建立行事曆，請使用者再說一次"
    ],
    "evidence": [
      { "work": "n8n-ops-automation", "note": "AI 店長助理與 LINE 個人助理" }
    ]
  },
  {
    "id": "ai-coding-deploy",
    "icon": "cloud",
    "title": "AI 協作開發與網站部署",
    "summary": "用自然語言請 AI 寫出網站，發布到網路上，並串接資料保存。",
    "points": [
      "用 Claude Code 依老師規格生成初版，再重新設計視覺與 UI/UX、串接訂單；圖片用 ChatGPT 生成",
      "用 GitHub Pages 發布成公開網址，並做成可加入手機主畫面的 PWA",
      "購物車結帳經 Google Apps Script 寫入試算表，並在試算表核對訂單真的寫入",
      "用 Git 版本、自動檢查與 Diff 驗收 AI 的修改，並把訂單改接到 Supabase 資料庫"
    ],
    "evidence": [
      { "work": "potstickers-ai-coding-site", "note": "一煎鍾情展示網站" },
      { "work": "ai-coding-git-supabase-skill", "note": "Git、Supabase 與 Skill" }
    ]
  }
];

/*
 * 「從需求到檢核的規劃流程」區塊已於 2026-11-08 移除（內容與上方能力卡重複）。
 * 原始資料備份在 _本機資料/_舊版備份/method-20261108/capabilities.js，
 * 要加回來時，把那段 window.PORTFOLIO_METHOD = {...} 貼回這裡即可。
 */
window.PORTFOLIO_METHOD = null;
