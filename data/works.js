/*
 * 作品資料 —— 新增作品只需要修改這個檔案（說明見 README.md）
 * ------------------------------------------------------------
 * 請維持 JSON 格式：鍵與字串都用雙引號、最後一筆後面不要加逗號。
 * 沒有資料的欄位直接省略，不要填假資料。
 *
 * 範例（僅供格式參考，請勿取消註解成為真實資料）：
 * {
 *   "id": "brand-dm-01",
 *   "title": "作品名稱",
 *   "category": "brand-visual",
 *   "summary": "一句話簡介（卡片上顯示）",
 *   "description": "詳細說明，可用空行分段。",
 *   "tools": ["Canva", "ChatGPT"],
 *   "coverImage": "works/brand-dm-01/cover.jpg",
 *   "preview": [
 *     { "type": "image", "src": "works/brand-dm-01/page-1.jpg", "alt": "DM 正面" },
 *     { "type": "pdf",   "src": "works/brand-dm-01/dm.pdf" }
 *   ],
 *   "links": [
 *     { "label": "查看簡報", "url": "https://..." }
 *   ],
 *   "completedAt": "2026-10"
 * }
 */
window.PORTFOLIO_WORKS = [
  {
    "id": "personal-ai-studio",
    "featured": true,
    "title": "我的 AI 工作室：讓多個 AI 分工、互相檢查",
    "category": "ai-agent-workflow",
    "summary": "把常用的 AI 整理成一個小團隊：共用一份工作手冊，依任務分派，做的和檢查的分開，出過的錯寫成規則。",
    "description": "【1｜想解決什麼】\n同時使用好幾個 AI，會遇到三個麻煩：每次換對話都要重新交代、不同 AI 的做法不一致、AI 說做好了卻有遺漏。我把這些經驗整理成一套固定的工作方式，讓不同的 AI 進來都先讀同一份手冊。\n\n【2｜怎麼運作】\n・共用手冊：寫明做事規則、哪些事要先問我、檔案放在哪裡。\n・依任務讀資料：先看手冊，再讀這次需要的規則、決策和錯誤紀錄，不用每次全部重講。\n・分工：Claude 負責統籌、寫程式和驗收；GPT 負責文案和創意；Gemini 負責市調和資料整理。\n・分級：簡單的整理用輕量模型，困難的架構設計才用高階模型，避免浪費額度。\n・交接：換對話或換 AI 時，用交接檔寫清楚做到哪裡、還剩什麼。\n・監工頁：在同一個介面查看各個 AI 正在做什麼、用哪個模型、用量多少，也能查每個角色的職責和使用時機。\n\n【3｜怎麼控制品質】\n・做的和檢查的分開：成品交給另一個 AI 驗收，每一條都要有證據。\n・退回只重做一次：還是沒過就停下來，由我決定。\n・大事先問：刪除檔案、對外發布、寄信、花錢，都要先經過我同意。\n・錯誤變成規則：例如曾經一次排入太多圖片，耗掉大量額度，之後就改成「先做兩三個樣本，確認後才擴大」。\n\n【4｜我的角色】\n我負責設計 AI 團隊的工作方式，並為結果把關：\n・定分工規則：哪類工作交給哪個 AI、用哪一級的模型。\n・設關卡：劃清哪些事 AI 可以直接做，哪些必須先問我。\n・訂驗收原則：做的和檢查的分開，每一條都要有證據。\n・改流程：在實際使用中找出問題，要求修正，並要求把教訓寫成之後的規則。\n手冊、技能和程式由 AI 協助撰寫，我負責確認和取捨。\n\n【5｜目前的範圍】\n這是我個人使用的工作環境，不是商業產品。部分功能只能在我的電腦上使用，重要決定仍由我確認。",
    "badge": "課外延伸作品",
    "notice": "個人使用的工作環境，由 AI 協助建立。前兩張為實際畫面，其餘為重新繪製的示意圖，人像為 AI 生成；不含金鑰與內部紀錄。",
    "tools": [
      "Claude Code",
      "ChatGPT Codex",
      "Gemini API",
      "GitHub"
    ],
    "coverImage": "works/personal-ai-studio/cover-roles.jpg",
    "previewStyle": "spotlight",
    "preview": [
      {
        "type": "image",
        "src": "works/personal-ai-studio/roles.jpg",
        "alt": "AI 工作室監工頁的角色畫面：總管分派給規劃、找資料、製作、驗收四個角色",
        "caption": "① 角色頁：總管接任務，分派給規劃、找資料、製作、驗收四個角色"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/monitor-working.jpg",
        "alt": "監工頁：Claude Code、ChatGPT Codex、Gemini 同時處理各自的任務",
        "caption": "② 監工頁：三個 AI 同時工作，看得到任務、模型和用量"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/architecture.jpg",
        "alt": "AI 工作室架構：共用手冊、三個 AI 分工、另一個 AI 驗收",
        "caption": "③ 整體架構：所有 AI 先讀同一份手冊，再依任務分工"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/workflow-me.jpg",
        "alt": "工作流程七步驟：由我提出需求、最後由我確認，中間交給 AI 製作與驗收，沒過就退回重做",
        "caption": "④ 一件工作從需求到確認，沒過驗收就退回"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/roles-and-levels.jpg",
        "alt": "輕、中、重三個等級各自適合的工作",
        "caption": "⑤ 依工作難度分級，避免浪費額度"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/guardrails.jpg",
        "alt": "AI 可以直接做的事，和必須先詢問的事",
        "caption": "⑥ 小事直接做，不能輕易復原的事先問"
      },
      {
        "type": "image",
        "src": "works/personal-ai-studio/mistake-to-rule.jpg",
        "alt": "三個實際錯誤和對應的規則",
        "caption": "⑦ 三個實際發生過的錯，和之後的做法"
      }
    ],
    "completedAt": "2026-12-12 ~ 2026-12-29"
  },
  {
    "id": "uiux-showcase-orbit",
    "featured": true,
    "title": "UI／UX 精選：太空貓星系",
    "category": "product-uiux",
    "summary": "會看著游標、換動作的太空貓，帶你進入六個作品世界。以原生 CSS 與 JavaScript 做出 2.5D 互動，不靠動畫函式庫。",
    "description": "我把 6 個可操作的網頁作品收進一個太空主題的精選頁，讓入口本身也能展現互動設計。\n\n【1｜互動與動畫技術】\n・視線追蹤：計算游標與太空貓的相對位置，讓牠跟著游標轉向。\n・六個世界：移到不同星球，天空色調和太空貓動作一起切換；手機改用左右滑動。\n・星球軌道：以 CSS offset-path 讓星球沿橢圓軌道繞行，並從作品截圖後方穿過，做出前後景深。\n・頁內預覽：不離開頁面就能放大看作品，關閉後回到原本位置。\n\n【2｜我怎麼分配 AI】\n・我：決定太空貓與六個世界的方向，撰寫需求與驗收條件，挑選方案並確認每次修改。\n・Claude Code：完成第一版頁面、作品內容與截圖整理。\n・GPT-6.3 Astra：Astra 推出後，我請它接手整頁風格改版與互動特效，測試它的實作能力。\n・交接文件先寫清楚不能改的內容、特效的正確行為和手機操作方式，再請另一個 AI 接手。\n\n【3｜效能與無障礙】\n動畫離開畫面就停止；偵測到省流量或較低階的裝置會改用精簡效果；星球轉動可以暫停，也支援鍵盤操作與「減少動態」設定。\n\n【4｜收錄作品】\n一煎鍾情、Lucky Life 第一與第二階段、銷售與庫存儀表板、鍋貼排班系統、AI 實戰作品集。每件都附 UI 設計重點、我的角色與 AI 協作方式。",
    "badge": "課外延伸作品",
    "tools": [
      "Claude Code",
      "GPT-6.3 Astra",
      "CSS 動畫",
      "JavaScript",
      "GitHub Pages"
    ],
    "coverImage": "works/uiux-showcase-orbit/cover.jpg",
    "preview": [
      {
        "type": "image",
        "src": "works/uiux-showcase-orbit/cover.jpg",
        "alt": "UI／UX 作品精選首頁：太空貓與六顆作品星球"
      }
    ],
    "links": [
      {
        "label": "開啟作品精選",
        "url": "https://bhkisi999-tw.github.io/AI-Portfolio/showcase/"
      }
    ],
    "completedAt": "2026-12-20"
  },
  {
    "id": "constellation-aquarius-film",
    "featured": true,
    "title": "CONSTELLATION：水瓶座覺醒",
    "category": "brand-content",
    "badge": "課外延伸作品",
    "summary": "約 1 分鐘的電玩風格科幻動作短片：先用 GPT 畫好首尾幀，再以 Google Flow 生成動態，完成戰甲覺醒與水蛇對決。",
    "description": "《CONSTELLATION》是我構思的星座戰士短片系列，第一部是水瓶座覺醒篇。主角推開科技門，走進荒廢的籃球場，握碎星座水晶球、披上戰甲，手持長槍迎戰異獸。成片約 1 分鐘（1920×1080、30 fps），沒有字幕與配樂，以畫面和音效說故事。\n\n【製作流程】設定圖 → 首尾幀分鏡 → 影片生成 → 剪接後製。不直接用一句話生成影片，而是先把每個鏡頭的起點和終點畫好，再讓 AI 補上中間的動作。\n\n【1｜先用 GPT 建立視覺設定】\n・主角：變身前的角色設定表，包含三視圖、服裝細節與配色。\n・異獸：「深淵獵獸」設定表，分成普通型與體型更大的首領型，以深灰骨甲與熔岩橙紋路為主。\n・場景：荒廢籃球場的多角度設定，以夕陽、積水與破損籃框營造氛圍。\n・道具：水瓶座水晶球與長槍各有單品圖。\n・設定圖用來定方向。實際生成後，異獸和場景仍與原始設定有些差異，所以再用首尾幀控制每個鏡頭。\n\n【2｜用首尾幀控制鏡頭】\n・每個主要鏡頭先用 GPT 生成「第一格」和「最後一格」，決定構圖、站位與動作結果。\n・再交給 Google Flow 生成中間的動態，戰鬥片段多為 4 秒。\n・例如水蛇登場：首幀是舉槍蓄勢，尾幀是水蛇張口，中間由水柱匯集成形。\n・鏡頭要連續時，就取上一段的最後一格，修復畫面後當成下一段的起點。\n\n【3｜技術難點：跨鏡頭的角色一致性】\n・問題：生成式 AI 每次都是重新產生畫面，不會真正記得同一個人。角度、光線或表情一變，五官比例就可能偏移，也就是「身分漂移」。\n・角度：從回望轉到正面，可見的臉部特徵不同，兩張臉卻要被認出是同一個人。\n・光線：夕陽逆光會改變臉部明暗與膚色，既要融入場景，又不能讓輪廓走樣。\n・連戲：服裝、背包、籃框、落日與落葉都要固定，只讓人物姿態改變，兩個鏡頭才能剪進同一場戲。\n・取捨：這些條件必須在同一張圖裡同時成立，只要一項跑掉就得重來，迭代 15 次以上才定稿。\n\n【4｜剪接與畫面後製】\n・前半段：我訂出劇情順序、聲音要求和「不得更動角色、戰甲、武器與異獸」的限制，把 8 支片段交給 Claude Code 剪接。\n・後半段：我用 CapCut 剪輯戰鬥片段並調整速度，再接成完整影片。\n・Claude Code 撰寫影像處理程式，統一前後色調、補上中間影格，並用刀光、水浪與水環轉場銜接鏡頭。\n・命中瞬間加入衝擊波、短暫慢動作與鏡頭震動。\n・我看片時發現長槍生成的片段有變形，改由後製特效重新呈現凝結成形的過程。\n\n【我與 AI 的分工】\n・我：故事與世界觀、首尾幀構想、素材生成、戰鬥段剪輯、角色一致性把關、音效取捨、逐版看片與最終驗收。\n・GPT：角色、異獸、場景設定圖，以及首尾幀圖片。\n・Google Flow：依首尾幀生成影片片段與原聲。\n・Claude Code：前半段剪接、影像後製與音效處理。",
    "tools": [
      "ChatGPT",
      "Google Flow",
      "CapCut",
      "Claude Code"
    ],
    "coverImage": "works/constellation-aquarius-film/cover.jpg",
    "preview": [
      {
        "type": "video",
        "src": "works/constellation-aquarius-film/film.mp4",
        "duration": "1:00",
        "caption": "完整影片（約 1 分鐘，有聲音）",
        "poster": "works/constellation-aquarius-film/cover.jpg"
      },
      {
        "type": "image",
        "src": "works/constellation-aquarius-film/face-side.jpg",
        "alt": "主角在夕陽下的荒廢籃球場回望鏡頭",
        "caption": "角色一致性 1：回望鏡頭\n難點：身體背對、頭部轉回鏡頭，臉部有一側被遮住，模型得自行推算五官，最容易變成另一個人。\n控制重點：眉眼、鼻樑、鬍渣與髮型輪廓，都要對得上正面的臉。"
      },
      {
        "type": "image",
        "src": "works/constellation-aquarius-film/face-front.jpg",
        "alt": "主角在夕陽下的荒廢籃球場正面近景",
        "caption": "角色一致性 2：正面鏡頭\n難點：五官完全露出，比例稍有偏差就看得出來；夕陽的明暗與暖色，也會改變臉部輪廓和膚色。\n控制重點：人物換了角度，服裝、籃框、落日與落葉的位置仍要和回望鏡頭連戲。"
      },
      {
        "type": "image",
        "src": "works/constellation-aquarius-film/first-last-frames.jpg",
        "alt": "兩組鏡頭的首幀、生成過程與尾幀對照",
        "caption": "首尾幀對照：左為 GPT 生成的首幀，中為 Google Flow 生成的動態，右為 GPT 生成的尾幀"
      },
      {
        "type": "image",
        "src": "works/constellation-aquarius-film/armor.jpg",
        "alt": "水瓶座戰士身穿深藍戰甲、手持長槍，站在夕陽下的荒廢籃球場",
        "caption": "戰甲覺醒與長槍召喚"
      },
      {
        "type": "image",
        "src": "works/constellation-aquarius-film/beast.jpg",
        "alt": "異獸從廢墟中走出，背後是橘紅夕陽",
        "caption": "異獸登場"
      }
    ],
    "completedAt": "2026-12-28",
    "notice": "影片中的人物、異獸與場景皆為 AI 生成畫面。"
  },
  {
    "id": "ririsheng-street-site",
    "featured": true,
    "title": "日日省：超能商店街",
    "category": "product-uiux",
    "summary": "可以逛的 3D 微縮商店街：六間會自轉的 WebGL 立體小屋、日夜變化與煙火，再把接單、庫存、排班做成能親手操作的示範。",
    "description": "日日省是我模擬經營的品牌，主題是用自動化幫小店省時間。我把六項服務做成一條微縮商店街，讓訪客用逛街的方式看懂，再親手操作一次。\n\n【1｜3D 與動畫技術】\n・立體小屋：六間店都是 GLB 3D 模型，用 WebGL2 即時渲染。沒有套用 3D 函式庫，光影、金屬反光和柔邊陰影由專用著色器（shader）計算。\n・鏡頭轉場：點選店家時鏡頭推近，離開時拉回整條街。\n・日夜與煙火：逛完兩間轉黃昏、四間入夜亮燈，六間全逛完放煙火；煙火以 Canvas 粒子即時繪製。\n・角色動畫：吉祥物「小時」會走路、上發條、指路，並依訪客選的困擾帶路。\n\n【2｜可操作的服務示範】\n送出一筆訂單，備餐表會更新，隔壁店的庫存同步扣除；改單沿用原單號；排班可以實際換人。訂單和庫存共用同一份示範資料，不是靜態畫面。\n\n【3｜我怎麼分配 AI】\n・我：決定商店街概念、六項服務與導覽動線，挑選設計稿，逐版驗收並提出修改。\n・GPT-6.3 Astra（Codex）：Astra 推出後，我用這個專案實測它的 3D 能力，由它依設計稿建立模型，開發渲染、互動與導覽。\n・Claude Code：首頁版面與無障礙改善，以及後續服務影片的整合上線。\n・換 AI 接手時用交接文件銜接，寫明已定案的設計、驗收結果和待修項目，避免重做或改掉已確認的部分。\n\n【4｜效能與體驗】\n手機版點了才載入 3D，影片延後載入；支援加到主畫面與離線快取，也會配合系統的「減少動態」設定。",
    "badge": "課外延伸作品",
    "tools": [
      "GPT-6.3 Astra（Codex）",
      "Claude Code",
      "WebGL2",
      "Canvas",
      "GitHub Pages"
    ],
    "coverImage": "works/ririsheng-street-site/cover.jpg",
    "preview": [
      {
        "type": "image",
        "src": "works/ririsheng-street-site/cover.jpg",
        "alt": "超能商店街首頁畫面"
      }
    ],
    "links": [
      {
        "label": "開啟網站",
        "url": "https://bhkisi999-tw.github.io/Biz-ririsheng/"
      }
    ],
    "completedAt": "2026-12-16 ~ 2026-12-24",
    "notice": "日日省為個人模擬經營的品牌；網站中的店家、訂單與數字皆為示範內容。"
  },
  {
    "id": "ririsheng-films",
    "featured": true,
    "title": "日日省：宣傳短片",
    "category": "brand-content",
    "summary": "7 支短片、7 種做法，從 3D、粒子特效到積木定格。由我規劃與驗收，混搭 Claude Opus 與 GPT Astra 製作。",
    "description": "日日省是我模擬經營的品牌。我為它做了一支總覽和六支服務短片，每支換一種視覺技術。影片以程式逐格算出畫面，所以鏡頭、光影和節拍都能精準修改。\n\n【1｜3D 與特效技術】\n・3D 場景：4 支以 three.js 製作，包含材質、燈光、景深、光暈與鏡頭運動。\n・粒子與著色器：訂單紙溶解成粒子，冷凍庫炸開再重組，粒子最後聚成叫貨單。\n・2D 動畫：漫畫分格、文字閃切，以及用 Python 逐格合成的光學轉場。\n・聲音：配樂與音效以程式編曲、合成，讓動作對準節拍。\n\n【2｜我的混搭方法：Opus × Astra】\n我先用 Astra 測試性能，新版 Claude Opus 推出後再加入混搭，讓兩個 AI 各做擅長的事。《庫存叫貨》與《形象網站》就是這樣完成的：\n1. 我：決定故事，從參考裡選出要用的特效。\n2. GPT-6.3 Astra：讀懂參考特效的原始碼，拆解成動畫說明書。\n3. Claude Opus：依說明書寫出 3D 場景、鏡頭、動畫與配樂。\n4. 我：先看樣本，點頭後才做完整版。\n5. 獨立驗收：由沒有參與製作的 AI 小幫手檢查，不合格就退回重做。\n6. 我：看完整片，提出修改並決定上線。\n\n【3｜代表作：形象網站怎麼完成】\n・起點：一個普通網頁，標題長成液態金屬，水晶游標劃過，網站開始有了質感。\n・技術：金屬與水晶用 three.js 的物理材質計算反光、折射與色散；商店街收進一顆水晶球，鏡頭再穿進球裡。\n・實錄結合 3D：逐格錄下我自己的網站，再接上街燈、噴水池，以及網頁翻面變成儀表板的 3D 動畫。\n・過程：3 張靜態畫面 → 5 秒樣本 → 30 秒初版 → 我提出三處修改 → 定稿。\n\n【4｜其他影片的分工】\n・總覽片：GPT-6.3 Astra 製作，包含場景生成、動畫與配樂。\n・網站訂單、線上排班表：Claude Opus 製作 3D 場景與動畫。\n・圖片素材：LINE 自動回覆用 Gemini 生成，評論整理用 ChatGPT 生成。\n・影片風格：網站訂單、LINE 自動回覆、評論整理、線上排班表，使用 GitHub 開源 Skill「Lemo-Opuscar」的風格，再換成自己的角色、場景和故事。\n・旁白：LINE 自動回覆以 CapCut 文字轉語音製作。\n\n【5｜我負責的判斷】\n決定故事、挑選風格、定稿腳本、看片修改與最終驗收。例如排班表原本是試算表風格，我覺得質感太平，改成積木；庫存片第一版的比喻不夠直覺，就整支重做。",
    "badge": "課外延伸作品",
    "notice": "日日省為個人模擬經營的品牌；影片中的店家、人物、訂單與數字皆為示範內容。",
    "tools": [
      "Claude Code（Opus）",
      "GPT-6.3 Astra",
      "ChatGPT",
      "Gemini",
      "three.js",
      "Python",
      "Lemo-Opuscar",
      "CapCut"
    ],
    "coverImage": "works/ririsheng-films/cover.jpg",
    "preview": [
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/result.mp4",
        "caption": "1｜總覽：你只看結果（30 秒）\n技術：AI 生成 7 張寫實場景，用 Python 與 OpenCV 逐格做出鏡片折射、翻頁、雨絲和熱氣。\nAI 分工：GPT-6.3 Astra 製作。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/stock.mp4",
        "caption": "2｜庫存叫貨：打烊前的 17 包（25 秒）\n技術：用 three.js 3D 做出透視掃描、溶解成粒子、數字彈撞、炸開重組、粒子聚成叫貨單，由同一批亮黃粒子串起。\nAI 分工：Astra 拆解特效，Claude Opus 製作。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/website.mp4",
        "caption": "3｜形象網站（30 秒）\n技術：用 three.js 3D 做出液態金屬標題、會折射的水晶游標、穿進水晶球的商店街、噴水池與亮起的街燈，最後網頁翻面變成儀表板；搭配自己網站的逐格實錄，1080p、每秒 60 格。\nAI 分工：Astra 拆解特效，Claude Opus 製作 3D、剪接與配樂。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/line.mp4",
        "caption": "4｜LINE 自動回覆（25 秒）\n技術：使用 GitHub 開源 Skill「Lemo-Opuscar」的文字閃切風格，字卡和畫面以 150 BPM 節拍硬切。\nAI 分工：Gemini 生成 8 張角色與場景圖，CapCut 文字轉語音製作中文旁白。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/review-demo.mp4",
        "caption": "5｜評論整理（25 秒）\n技術：使用 GitHub 開源 Skill「Lemo-Opuscar」的漫畫分格風格，角色破格出場，一拳炸開畫面格子。\nAI 分工：ChatGPT 生成角色定裝與分鏡圖，再以程式完成分格、動畫與配樂。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/orders.mp4",
        "caption": "6｜網站訂單（32 秒）\n技術：three.js 3D，使用 GitHub 開源 Skill「Lemo-Opuscar」的桌面卡片穿梭風格。立體像素小人、一鏡到底的運鏡、景深與光暈，動作對準音樂節拍。\nAI 分工：Claude Opus 製作。"
      },
      {
        "type": "video",
        "src": "https://bhkisi999-tw.github.io/Biz-ririsheng/videos/schedule.mp4",
        "caption": "7｜線上排班表（25 秒）\n技術：three.js 3D，使用 GitHub 開源 Skill「Lemo-Opuscar」的積木玩具風格。柔光箱、環境光照與淺景深模擬微距攝影；角色每秒 12 格、鏡頭 24 格，做出定格動畫感。\nAI 分工：Claude Opus 製作。"
      }
    ],
    "links": [
      {
        "label": "到日日省網站看",
        "url": "https://bhkisi999-tw.github.io/Biz-ririsheng/"
      }
    ],
    "completedAt": "2026-12-15 ~ 2026-12-24"
  },
  {
    "id": "jinyuanbao-year-end-party-2026",
    "title": "金元寶鍋貼：2026 年度感恩尾牙企畫",
    "category": "business-pitch",
    "summary": "為模擬餐飲品牌規劃的 20 人年度尾牙企畫，包含企畫書、簡報、主視覺與 Podcast。",
    "description": "以模擬企業「金元寶鍋貼」為對象，將年度尾牙定位為結合員工犒賞、組織認同、跨職能交流、年度成果回顧與未來展望的內部管理活動。\n\n企畫書共 26 頁、17 章，涵蓋企業背景、需求分析、SMART 目標、創意主題、場地可行性、活動流程、餐飲外燴與食品安全、團隊遊戲、員工表揚與抽獎、財務預算與成本效益、專案管理、風險管理、成效評估與 PDCA 改善；並比較經濟型、標準型、豪華型三種預算方案。\n\n簡報共 15 頁，整理企畫重點與 2027 年 PDCA 管理展望；另製作兩款活動主視覺與 Podcast 音訊版本。\n\n本作品為課程作業，企業營運數據、預算與績效目標均為模擬假設，不代表實際舉辦活動或取得廠商報價。",
    "tools": ["ChatGPT", "Gemini Notebook"],
    "coverImage": "works/jinyuanbao-year-end-party-2026/key-visual-outdoor.jpg",
    "preview": [
      { "type": "image", "src": "works/jinyuanbao-year-end-party-2026/key-visual-outdoor.jpg", "alt": "2026 年度尾牙盛宴主視覺：戶外庭園宴會版" },
      { "type": "image", "src": "works/jinyuanbao-year-end-party-2026/key-visual-indoor.jpg", "alt": "2026 年度尾牙盛宴主視覺：室內宴會廳版" },
      { "type": "pdf", "src": "works/jinyuanbao-year-end-party-2026/slides.pdf", "caption": "企畫簡報（15 頁）" },
      { "type": "pdf", "src": "works/jinyuanbao-year-end-party-2026/proposal.pdf", "caption": "企畫書（26 頁）" },
      { "type": "audio", "src": "works/jinyuanbao-year-end-party-2026/podcast.m4a", "alt": "Podcast：鍋貼店尾牙企劃（約 17 分鐘）" }
    ],
    "links": [
      { "label": "開啟企畫簡報 PDF", "url": "works/jinyuanbao-year-end-party-2026/slides.pdf" },
      { "label": "開啟企畫書 PDF", "url": "works/jinyuanbao-year-end-party-2026/proposal.pdf" }
    ],
    "completedAt": "2026-11-03"
  },
  {
    "id": "dumpling-shop-startup-pitch",
    "title": "現代快餐飲品牌：創業募資與營運計畫書",
    "category": "business-pitch",
    "summary": "以商業模式九宮格（BMC）為核心，為小型鍋貼店規劃的 16 頁創業募資提案簡報。",
    "description": "從外帶與外送市場切入，鎖定「外送悶軟」與「尖峰久候」兩個痛點，提出「8 分鐘極速出餐＆完美酥脆交付」的價值主張，並以商業模式九宮格整理整體營運架構。\n\n簡報內容包含：依時間與價格敏感度描繪客群輪廓、站前街角店與住宅側街店兩處場址比較、平價版與品質版的單份直接成本解析、透氣紙盒與一般 PP 盒的包材取捨、收貨到外送的食安管制重點、高麗菜價格與外送抽成的財務敏感度分析、損平點試算，以及募資需求、資金用途與 30 天關鍵路徑。\n\n簡報中的租金、成本、損平點與募資金額均標示為教材或情境假設，尚待驗證，不代表實際開店數據。",
    "tools": ["Gemini Notebook"],
    "coverImage": "works/dumpling-shop-startup-pitch/cover.jpg",
    "preview": [
      { "type": "pdf", "src": "works/dumpling-shop-startup-pitch/pitch.pdf", "caption": "創業募資提案簡報（16 頁）" }
    ],
    "links": [
      { "label": "開啟募資提案 PDF", "url": "works/dumpling-shop-startup-pitch/pitch.pdf" }
    ],
    "completedAt": "2026-11-04"
  },
  {
    "id": "hedeng-bmc-taipei",
    "title": "禾燈鍋貼臺北市加盟門市：商業模式九宮格",
    "category": "business-pitch",
    "summary": "以商業模式九宮格拆解連鎖餐飲加盟門市的客群、價值主張、通路與成本收益結構。",
    "description": "以虛構品牌「禾燈鍋貼」的臺北市加盟門市為分析對象，依商業模式九宮格的九個構面整理：目標客層（上班族、學生族群、家庭客群、附近居民、外帶外送消費者，並區分主要、次要與潛在成長客群及用餐時段）、價值主張、通路、顧客關係、收益來源、關鍵資源、關鍵活動、關鍵合作夥伴，以及固定與變動成本結構。\n\n以圖像化版面呈現整份分析，讓九個構面能在一張圖中對照閱讀。",
    "badge": "課堂練習・虛構品牌",
    "notice": "「禾燈鍋貼」為課堂練習使用的虛構品牌，圖中內容為模擬分析，不代表任何實際企業的營運資料。",
    "tools": ["ChatGPT"],
    "coverImage": "works/hedeng-bmc-taipei/bmc.jpg",
    "preview": [
      { "type": "image", "src": "works/hedeng-bmc-taipei/bmc.jpg", "alt": "禾燈鍋貼臺北市加盟門市商業模式九宮格" }
    ],
    "completedAt": "2026-11-04"
  },
  {
    "id": "wasen-izakaya-brand",
    "title": "和煎 わせん：居酒屋品牌視覺",
    "category": "brand-content",
    "summary": "為居酒屋品牌「和煎 わせん」設計 Logo，並延伸至開幕海報、餐點宣傳圖與招牌、啤酒杯、服裝樣張。",
    "description": "Logo 以扇形外框結合鍋貼褶紋線條，搭配金色書法字「和煎」與日文「わせん」。\n\n品牌延伸包含「和煎之宴・盛大開幕」行銷海報、一張餐點宣傳圖，以及招牌、啤酒杯、服裝三款動態品牌樣張，呈現 Logo 在實際場景中的應用效果。",
    "tools": ["ChatGPT"],
    "coverImage": "works/wasen-izakaya-brand/logo.jpg",
    "preview": [
      { "type": "image", "src": "works/wasen-izakaya-brand/logo.jpg", "alt": "和煎 わせん 品牌 Logo" },
      { "type": "image", "src": "works/wasen-izakaya-brand/poster.jpg", "alt": "行銷海報：和煎之宴・盛大開幕", "caption": "行銷海報：和煎之宴・盛大開幕" },
      { "type": "image", "src": "works/wasen-izakaya-brand/dish.jpg", "alt": "餐點宣傳圖" },
      { "type": "image", "src": "works/wasen-izakaya-brand/mockup-sign.gif", "alt": "品牌樣張：招牌", "caption": "品牌樣張：招牌" },
      { "type": "image", "src": "works/wasen-izakaya-brand/mockup-beer-glass.gif", "alt": "品牌樣張：啤酒杯", "caption": "品牌樣張：啤酒杯" },
      { "type": "image", "src": "works/wasen-izakaya-brand/mockup-tshirt.gif", "alt": "品牌樣張：衣服", "caption": "品牌樣張：衣服" }
    ],
    "completedAt": "2026-11-05"
  },
  {
    "id": "lixianchong-product-ad",
    "title": "理線充：虛構商品品牌短影音",
    "category": "brand-content",
    "summary": "小組分工完成的約 34 秒產品廣告短片，從腳本、角色設定、分鏡圖到圖轉影片與剪輯。",
    "description": "為虛構商品「理線充」製作的品牌短影音，片長約 34 秒（1920×1080）。故事從咖啡廳裡纏成一團的充電線開始，帶出可收納充電線的充電器使用情境，並以「充了一小時，握著不燙手」「MIT 台灣製造」等畫面呈現賣點，最後以「理線充 現在入手！」收尾。\n\n製作流程：先用 ChatGPT 討論腳本與風格，再交給 Claude 產出包含角色、畫面、旁白與運鏡的分鏡腳本；固定角色與商品外觀後逐幕生成分鏡圖，用 Google Flow 將分鏡圖轉為影片片段，最後以 Google Vids 依腳本順序串接，背景音樂使用 Gemini 製作。\n\n因 Google Flow 有點數限制，由組員分工生成各幕片段，再合併成片。",
    "badge": "小組作品・虛構品牌",
    "notice": "本作品為課堂小組作品（組別六），由組員分工完成。「理線充」為虛構商品，影片中的人物與畫面皆為 AI 生成，產品功能與「台灣製造」等內容僅為廣告情境設定。",
    "tools": ["ChatGPT", "Claude", "Google Flow", "Google Vids", "Gemini"],
    "coverImage": "works/lixianchong-product-ad/cover.jpg",
    "preview": [
      { "type": "video", "src": "works/lixianchong-product-ad/promo-film.mp4", "duration": "0:34", "caption": "理線充品牌短影音（約 34 秒）" }
    ],
    "completedAt": "2026-11-06"
  },
  {
    "id": "ai-social-auto-post",
    "title": "AI 社群貼文：自動生成與發布流程",
    "category": "brand-content",
    "summary": "用 Google Opal 生成 IG 貼文的文案與圖片，再以 Make 串接試算表、Facebook 粉專與 Gmail，完成自動發文。",
    "description": "第一段：用 Google Opal 串成多步驟生成工作流。輸入 AI 相關主題後，依序生成 IG 貼文文案、把文案轉成圖片生成指令、產出 1:1 圖片，最後把文案與圖片排成 IG 版面輸出，並附上下載連結方便轉貼。\n\n第二段：用 Make 建立自動發文流程。Google 試算表新增一列貼文資料後，自動發布含圖片的 Facebook 粉專貼文，接著回寫試算表狀態，並寄送 Gmail 通知。設定過程搭配 Claude 協助，例如調整 Google 雲端硬碟圖片的共用權限，讓 Make 能讀取圖片。\n\n最後一張截圖是由 Make 自動發布到 Facebook 粉專的實際貼文。",
    "tools": ["Google Opal", "Make", "Google 試算表", "Facebook 粉專", "Gmail", "Claude"],
    "coverImage": "works/ai-social-auto-post/post-1.jpg",
    "preview": [
      { "type": "image", "src": "works/ai-social-auto-post/opal-workflow-public.jpg", "alt": "AI 社群內容生成工作流示意圖：主題輸入、AI 內容生成、圖像生成、內容整合、成果輸出", "caption": "AI 社群內容生成工作流（公開示意版）" },
      { "type": "image", "src": "works/ai-social-auto-post/post-1.jpg", "alt": "工作流產出的 IG 貼文：藍色機甲戰士", "caption": "產出的 IG 貼文 1" },
      { "type": "image", "src": "works/ai-social-auto-post/post-2.jpg", "alt": "工作流產出的 IG 貼文：賽博戰甲", "caption": "產出的 IG 貼文 2" },
      { "type": "image", "src": "works/ai-social-auto-post/make-scenario.jpg", "alt": "Make 自動發文流程：Google 試算表、Facebook 粉專、Google 試算表、Gmail 四個模組，右側為 Claude 協助設定的對話", "caption": "Make 自動化流程與 Claude 協助設定" },
      { "type": "image", "src": "works/ai-social-auto-post/facebook-post.jpg", "alt": "由 Make 自動發布到 Facebook 粉專的貼文截圖", "caption": "實際發布結果：由 Make 自動發布的 Facebook 粉專貼文" }
    ],
    "completedAt": "2026-11-09"
  },
  {
    "id": "goutie-excel-data-system",
    "title": "鍋貼店營運資料架構：Excel 營運儀表板",
    "category": "data-automation",
    "summary": "從設定選單、四大主檔到交易與計算表，在 Excel 建立一套能自動算出成本、庫存與毛利的鍋貼店營運系統。",
    "description": "以鍋貼店為情境，設計一套「能被自動化使用」的資料表：用「設定選單」集中管理所有下拉選項；商品、供應商、原物料主檔與商品配方 BOM 都轉成 Excel 表格，新增資料時格式、下拉與公式會自動延伸；原物料的主要供應商只能選擇啟用中的供應商，並自動帶出名稱。\n\n交易端建立銷售紀錄與進貨紀錄；計算端依 BOM 用量與最近進貨單價算出商品成本（內用與外帶分開計算），再推算各物料的銷售消耗、目前庫存與庫存狀態（正常／低於安全庫存／缺料），並逐筆計算營收、毛利與毛利率。\n\n最後整合成營運儀表板：年、月、日三層下拉會互相連動，KPI、商品銷售排行、通路分析與庫存異常清單都會依篩選即時更新，全部以公式與動態陣列產生。",
    "badge": "課堂練習・模擬資料",
    "notice": "本作品為課堂練習，店名、商品、供應商（含聯絡人與電話）與交易資料皆為模擬資料。",
    "tools": ["Excel", "Claude for Excel", "ChatGPT"],
    "coverImage": "works/goutie-excel-data-system/dashboard.jpg",
    "preview": [
      { "type": "image", "src": "works/goutie-excel-data-system/dashboard.jpg", "alt": "Excel 鍋貼店營運儀表板：年月日篩選、核心指標、商品銷售排行、通路別分析與庫存異常清單", "caption": "營運儀表板：篩選年份後，所有指標即時更新" },
      { "type": "image", "src": "works/goutie-excel-data-system/architecture.svg", "alt": "鍋貼店營運系統架構圖：設定選單、四大主檔、交易紀錄、計算表到營運儀表板，以及後續的 VBA 與雲端延伸", "caption": "系統架構：資料從主檔、交易一路流向計算表與儀表板" },
      { "type": "image", "src": "works/goutie-excel-data-system/bom.jpg", "alt": "商品配方 BOM 表：每個商品使用的原物料、每份用量、單位與適用通路", "caption": "商品配方 BOM：成本與庫存消耗都從這裡換算" },
      { "type": "image", "src": "works/goutie-excel-data-system/inventory.jpg", "alt": "庫存管理表：期初庫存、累計進貨、銷售消耗、目前庫存與庫存狀態", "caption": "庫存管理：自動標示缺料與低於安全庫存的品項" },
      { "type": "image", "src": "works/goutie-excel-data-system/sales-records.jpg", "alt": "銷售紀錄表：銷售日期、訂單編號、商品、數量、金額、成本與銷售通路", "caption": "銷售紀錄：交易資料以表格登錄" }
    ],
    "completedAt": "2026-11-10"
  },
  {
    "id": "goutie-cloud-automation",
    "title": "鍋貼店營運自動化：VBA 一鍵報表與雲端儀表板",
    "category": "data-automation",
    "summary": "延伸 Excel 營運系統：用 VBA 一鍵產出日報、叫貨單與月報，再把資料搬上 Google 試算表，用 Apps Script 做成可新增銷售的網頁儀表板與每晚缺料通知。",
    "description": "本機自動化：在 Excel 建立「巨集按鈕」清單與自訂功能區，三個按鈕分別一鍵產生指定日期的營業日報（營收、毛利、通路小計、熱銷排行與明細）、依供應商分組產出可直接傳送的叫貨訊息（可調整數量並詢問送貨日），以及月底跨檔彙總每日日報產出營業月報，結果都另存成新檔。\n\n雲端儀表板：把 Excel 轉成 Google 試算表當作資料庫，用 Google Apps Script 撰寫後端讀取資料，前端網頁呈現營運關鍵指標、商品毛利率與銷售排行、通路營收占比與庫存健康度，年月日篩選會即時連動；並加上「新增銷售」表單，送出後直接寫回試算表。網頁採 RWD 響應式設計，電腦、平板與手機都能正常瀏覽與操作。程式碼由 Claude 與 ChatGPT 協助產生、修改與除錯。\n\n主動通知：設定每天晚上 9 點的觸發器，自動把缺料與低於安全庫存的品項整理成 Email 寄給自己。",
    "badge": "課堂練習・模擬資料",
    "notice": "本作品為課堂練習，店名、商品、供應商（含聯絡人與電話）與交易資料皆為模擬資料。線上儀表板可實際操作，按「新增銷售」送出的資料會直接寫入試算表。",
    "tools": ["Excel VBA", "Google 試算表", "Google Apps Script", "Gmail", "Claude", "ChatGPT"],
    "coverImage": "works/goutie-cloud-automation/web-kpi.jpg",
    "preview": [
      { "type": "image", "src": "works/goutie-cloud-automation/web-kpi.jpg", "alt": "網頁儀表板：年月日篩選與營運關鍵指標", "caption": "網頁儀表板：年／月／日篩選與營運關鍵指標" },
      { "type": "image", "src": "works/goutie-cloud-automation/web-products.jpg", "alt": "網頁儀表板：商品毛利率比較與商品銷售排行", "caption": "商品銷售分析：毛利率比較與銷售排行" },
      { "type": "image", "src": "works/goutie-cloud-automation/web-channels.jpg", "alt": "網頁儀表板：各通路營收占比甜甜圈圖與通路營運分析", "caption": "銷售通路分析：營收占比與通路排行" },
      { "type": "image", "src": "works/goutie-cloud-automation/web-inventory.jpg", "alt": "網頁儀表板：庫存健康度監控與庫存異常品項", "caption": "庫存健康度監控：缺料優先排在最前面" },
      { "type": "image", "src": "works/goutie-cloud-automation/web-add-sale.jpg", "alt": "網頁儀表板的新增銷售表單：日期、商品、數量、折扣、通路與備註", "caption": "新增銷售：在網頁填表，直接寫回 Google 試算表" },
      { "type": "image", "src": "works/goutie-excel-data-system/architecture.svg", "alt": "鍋貼店營運系統架構圖：Excel 資料架構、VBA 巨集、Google 試算表、Apps Script 後端與網頁儀表板", "caption": "系統架構：Excel 本機自動化與雲端儀表板" },
      { "type": "image", "src": "works/goutie-cloud-automation/macro-buttons.jpg", "alt": "Excel 巨集按鈕清單：產生銷售日報、產出叫貨單、產出營業月報", "caption": "VBA 巨集按鈕清單" },
      { "type": "image", "src": "works/goutie-cloud-automation/macro-daily-report.jpg", "alt": "巨集產出的鍋貼店營業日報：當日 KPI、各通路小計、熱銷商品排行與銷售明細", "caption": "一鍵產出：營業日報（另存新檔）" },
      { "type": "image", "src": "works/goutie-cloud-automation/macro-purchase-order.jpg", "alt": "巨集產出的鍋貼店叫貨單：依供應商分組的叫貨訊息、聯絡人與電話", "caption": "一鍵產出：叫貨單，依供應商分組、可直接複製傳送" },
      { "type": "image", "src": "works/goutie-cloud-automation/low-stock-email.jpg", "alt": "每晚自動寄出的缺料通知 Email：列出缺料與低於安全庫存的品項", "caption": "缺料自動 Email 通知" },
      { "type": "image", "src": "works/goutie-cloud-automation/low-stock-trigger.jpg", "alt": "Apps Script 執行記錄：已建立每天晚上 9 點執行缺料通知的觸發器", "caption": "Apps Script 觸發器：每天晚上 9 點自動執行" }
    ],
    "links": [
      { "label": "開啟線上儀表板", "url": "https://script.google.com/macros/s/AKfycbxGdaLpxrFnsJVx-AeuZD-wm_eUSsAx6GSIpQQT7tg62XFbKymWLrruz9OSCDrwAKY7mw/exec" }
    ],
    "completedAt": "2026-11-11"
  },
  {
    "id": "goutie-scheduling-sheet",
    "title": "鍋貼店智慧排班試算表：AI 自動排班與休假衝突候補",
    "category": "data-automation",
    "summary": "把排班規則寫清楚交給 AI 排出整月班表，再用公式自動檢查人力、偵測休假衝突並推薦候補人選。",
    "description": "延續鍋貼店的 Excel 營運系統，這次建立排班與工時管理：員工主檔記錄雇用類型與可配合的班別，排班設定集中管理班別時段、休息與實際工時，再加上休假申請表與排班表，讓主檔、事件紀錄與計算結果分開存放。\n\nAI 自動排班：把可上班班別、已請的假、開店與閉店人力、白天與晚上人數上限、連續上班天數等規則寫進 Prompt，讓 Claude 排出整月班表，並把這套流程存成可重複呼叫的 /auto-schedule Skill。排完不直接相信結果，而是用公式驗收：排班表右側的「每日人力防呆檢核」逐日比對人數上限，月班表也以顏色標示人數是否達標、請假與重複排班。\n\n休假衝突與候補：休假申請和已排的班衝突時，「候補建議」會自動列出衝突日期，並推薦當天沒排班、沒請假、可上該時段、且未連續上班六天的人；找不到人時標示「無人可補，請人工協調」。\n\n另外建立加班明細與工時彙總，並練習用 VBA 跨檔讀取業績報表中的達標日期與獎金設定，作為獎金計算的資料來源。",
    "badge": "課堂練習・模擬資料",
    "notice": "本作品為課堂練習，員工姓名、班表與工時皆為虛構資料；排班規則屬於課堂情境，不代表實際勞動法規的計算方式。",
    "tools": ["Excel", "Claude for Excel", "Excel VBA"],
    "coverImage": "works/goutie-scheduling-sheet/monthly-schedule.jpg",
    "preview": [
      { "type": "image", "src": "works/goutie-scheduling-sheet/monthly-schedule.jpg", "alt": "鍋貼店 6 月月班表：每位員工每天的上班時段或休假，下方統計白天與晚上人數，並附圖例說明", "caption": "月班表：AI 排出的整月班表，人數與請假以顏色標示" },
      { "type": "image", "src": "works/goutie-scheduling-sheet/leave-conflict-backup.jpg", "alt": "休假衝突自動偵測與候補建議：偵測到 2 筆衝突，一筆推薦兩位候補人選，另一筆標示無人可補", "caption": "休假衝突偵測：自動推薦候補人選，找不到人時提醒人工協調" },
      { "type": "image", "src": "works/goutie-scheduling-sheet/schedule-checks.jpg", "alt": "排班表與每日人力防呆檢核：排班日期、員工、班別、工時，右側設定開店時間、閉店班別與白天晚上人數上限", "caption": "排班表與每日人力防呆檢核：公式逐日比對人數上限" }
    ],
    "completedAt": "2026-11-12"
  },
  {
    "id": "goutie-staff-scheduling-web",
    "title": "鍋貼店員工排班系統：Google Apps Script 員工自助網頁",
    "category": "product-uiux",
    "summary": "把排班與薪資試算表做成員工自助網頁：點選星座卡片進入，就能查看班表、匯出行事曆、線上請假、設定可上班班別與查看薪資明細。",
    "description": "延續排班與薪資試算表，補上加班費、請假扣薪與薪資明細（應發、應扣、實發）後，把資料轉成 Google 試算表，再用 Google Apps Script 做成給員工自己操作的排班網頁。\n\n員工點選自己的星座卡片進入系統後，可以：查看月班表，每天的白天與晚上人數是否達標會以顏色標示；把自己的班表匯出到 Google 行事曆，或下載 .ics 檔加入 iPhone 行事曆；線上新增假單，選擇日期、假別與整班或部分時段，請假時數由系統計算；勾選自己可以上班的班別；查看個人薪資明細並下載 PDF。薪資頁另外設計 4 位數查詢密碼，保護個人隱私（作業展示版可直接查看）。\n\n資料流程：員工在網頁操作，前端把請求傳給 Apps Script 後端，後端讀寫 Google 試算表後，網頁再更新畫面。介面採深色星空主題與 RWD 響應式設計，手機也能操作；程式由 Claude 協助產生、修改與除錯。",
    "badge": "課堂練習・虛構資料",
    "notice": "本作品為課堂練習，員工姓名、班表與薪資皆為虛構資料。系統需以 Google 帳號登入，屬於內部使用工具，因此不提供公開連結，改以截圖呈現。",
    "tools": ["Google 試算表", "Google Apps Script", "HTML／CSS／JavaScript", "Google 行事曆", "Claude"],
    "coverImage": "works/goutie-staff-scheduling-web/employee-cards.jpg",
    "preview": [
      { "type": "image", "src": "works/goutie-staff-scheduling-web/employee-cards.jpg", "alt": "鍋貼排班系統首頁：7 張員工卡片，每位員工配一個星座徽章與員工編號", "caption": "員工卡片：點選自己的卡片進入系統" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/monthly-schedule.jpg", "alt": "月班表：每位員工每天的上班時間或休假，下方統計白天與晚上人數，並附圖例說明", "caption": "月班表：人數是否達標以顏色標示，可匯出到 Google 或 iPhone 行事曆" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/leave-request.jpg", "alt": "新增假單表單：請假日期、假別、整班或部分時段、請假起訖時間", "caption": "線上請假：選日期與時段，時數由系統計算" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/shift-availability.jpg", "alt": "班別維護：勾選早班、早午班、午晚班、晚班等可上班時段", "caption": "班別維護：員工自行勾選可上班的班別" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/payroll-lock.jpg", "alt": "薪資明細上鎖畫面：輸入 4 位數薪資查詢密碼", "caption": "薪資隱私：查看前需輸入 4 位數查詢密碼" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/payroll-detail.jpg", "alt": "個人薪資明細：本薪、獎金、加班費、勞健保自付額與實發薪資，可下載 PDF", "caption": "薪資明細：應發、應扣與實發薪資，可下載 PDF" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/payroll-pdf.jpg", "alt": "下載的 2026 年 6 月薪資明細表 PDF：員工資料、應發項目、扣款項目（含請假扣薪）與實發薪資", "caption": "下載的薪資明細 PDF：含加班費與請假扣薪" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/mobile-cards.jpg", "alt": "手機版畫面：員工卡片改為單欄排列", "caption": "手機版：RWD 響應式設計" },
      { "type": "image", "src": "works/goutie-staff-scheduling-web/zodiac-badges.jpg", "alt": "十二星座守護徽章概念圖：紫金色圓形徽章", "caption": "十二星座守護徽章概念圖：員工卡片使用的頭像" }
    ],
    "completedAt": "2026-11-13"
  },
  {
    "id": "ux-persona-usability-testing",
    "title": "AI 人設可用性測試：從卡點紀錄到排班系統原型",
    "category": "product-uiux",
    "summary": "用 AI 人設模擬使用者操作，記錄卡點、逐條決定採用或否決，再用 Figma Make 做成可互動原型，並重測驗證。",
    "description": "把前面做好的鍋貼店系統拿來做可用性測試：先在 Figma 練習介面與低保真線稿，再讓 AI 扮演不同使用者人設，依指定任務實際操作，只觀察「看到什麼、點哪裡、卡在哪一步」，不讓 AI 同時當設計顧問，避免混淆使用者行為與設計建議。\n\n第一輪（11/16）：針對銷售與庫存儀表板，由店長、資深店員、新進店員三種人設測試，整理出 22 個卡點，例如統計期間不明、庫存在頁面最底部、負庫存看不懂。第二輪用低保真互動模型重測，追蹤 33 項：已解決 8、未解決 14、新發現 11。\n\n第二輪（11/17）：針對員工排班系統，三位人設分別執行「找下一個排班日」「查看班表並找匯出入口」「申請 12/15 事假」，共記錄 14 個卡點。再逐條審核 AI 的改善建議，採用 4、修改 8、不採用 2，每一條都寫下理由；例如固定姓名欄有明確的辨認困難證據所以採用，單純加載入動畫缺乏證據所以不採用。修改後的低保真模型重測 20 項：已解決 6、未解決 8、新發現 6，並誠實標註哪些項目這一輪沒有測到。\n\n最後用 Figma Make 生成可互動原型。生成前先用 ChatGPT 與 Claude 完成角色任務、頁面需求、使用者流程與文字線稿，審查定稿後才轉成指令交給 Figma Make，避免反覆生成消耗點數。原型加入班別完整起訖時間、「我」的標記、日期範圍說明、請假摘要顯示日期、放棄前確認，以及讀取失敗與重試的狀態。",
    "badge": "課堂練習・AI 模擬測試",
    "notice": "本作品為課堂練習。所有測試都是 AI 扮演的人設模擬，不是真人使用者測試，結果只反映低保真模型與原型的情況，不代表正式系統已修復。原型使用虛構員工與示意資料，不連接正式系統，可點開連結實際操作。",
    "tools": ["Figma", "Figma Make", "Claude", "ChatGPT", "Google 試算表"],
    "coverImage": "works/ux-persona-usability-testing/after-monthly.jpg",
    "preview": [
      { "type": "image", "src": "works/ux-persona-usability-testing/before-monthly.jpg", "alt": "改善前的月班表：班別格子只顯示 11、10、18 等數字，標題停在 6 月", "caption": "改善前：班別格子只有數字，看不出上下班時間" },
      { "type": "image", "src": "works/ux-persona-usability-testing/after-monthly.jpg", "alt": "改善後的原型月班表：班別顯示完整起訖時間，自己的姓名旁有我的標記，並標示日期範圍", "caption": "改善後：完整起訖時間、「我」的標記與日期範圍說明" },
      { "type": "image", "src": "works/ux-persona-usability-testing/before-leave-form.jpg", "alt": "改善前的新增假單表單：日期欄位與摘要沒有明確呈現所選日期", "caption": "改善前：選好日期後，摘要沒寫出日期" },
      { "type": "image", "src": "works/ux-persona-usability-testing/after-leave-summary.jpg", "alt": "改善後的原型請假摘要：清楚列出請假日期、時段、預計時數與扣除休息", "caption": "改善後：請假摘要直接列出日期、時段與時數" },
      { "type": "image", "src": "works/ux-persona-usability-testing/after-discard-confirm.jpg", "alt": "原型的放棄確認視窗：要放棄已填寫的內容嗎，可選繼續填寫或放棄", "caption": "改善後：關閉前先確認，避免已填內容直接消失" },
      { "type": "image", "src": "works/ux-persona-usability-testing/after-load-error.jpg", "alt": "原型的讀取失敗狀態：顯示無法取得你的班表，並提供重試與返回按鈕", "caption": "例外狀態：讀取失敗時說明原因並提供重試" }
    ],
    "links": [
      { "label": "開啟互動原型（Figma Make）", "url": "https://www.figma.com/make/L1NmMQRGQfBkG05TONjObP/Prototype-Lab%EF%BD%9C%E6%8E%92%E7%8F%AD%E8%A1%A8?p=f" }
    ],
    "completedAt": "2026-11-17"
  },
  {
    "id": "baihai-ai-workflow-prd",
    "title": "八海雲龍排班管理：從需求分析到 AI 工作流與 PRD",
    "category": "product-uiux",
    "summary": "把老闆「自動排班」的想法拆成問題與目標、比較三種方案，再畫成 5 個角色的 AI 工作流泳道圖，並整理成含 10 項功能與 9 個驗收情境的 PRD。",
    "description": "小組專案以課堂虛構品牌「八海雲龍」為對象。老闆提出的需求是：每次排班容易撞班或人力不足，臨時有人請假也很難調度，希望能自動排班、提示衝突並推薦替補。\n\n第一步，需求分析（11/18）：沒有直接開始做自動排班，而是先把原始要求拆成「問題」「目標」「候選解法」三層，用 AI 做需求品質檢查找出資訊缺口、設計訪談問題、模擬店經理等角色進行訪談，並研究既有排班工具的做法。接著寫成口述逐字稿與老闆對齊：第一階段最重要的目標是改善臨時缺人時找替補的困難，而不是整個月的班表交給 AI；衡量指標是替補確認耗時、缺班補足情況與人工聯絡人次，不設定沒有根據的改善百分比。\n\n第二步，方案決策：比較「A 人工表格管理」「B 規則式排班＋衝突提示＋替補人選推薦」「C AI 智慧自動排班」，決定第一階段採用 B：可行性高、所需資料明確，不必等待大量歷史資料，店長仍負責最後核准。C 因為沒有足夠歷史資料、也沒有證據顯示比規則式更有效，列為後續評估；「縮短 30%」只是待驗證的目標，要先測量現況。\n\n第三步，工作流泳道圖（11/19）：用 draw.io 製作。初版只有員工、AI 系統與店長 3 個角色；完成版 v4.0 擴充為 5 個角色，補上驗證碼登入與首次改碼、連續錯誤 3 次暫停 15 分鐘、忘記驗證碼由店長核對後重設、每次選擇已授權的門市、AI 辨識並拆分多筆需求、逐筆確認、儲存失敗時保留內容而不偽稱成功，以及跨門市換班由店長審核。固定規則（身分驗證、門市授權、班次有效性）交給一般程式檢查，只有理解自然語言的部分交給 AI，每個分支都有下一步。\n\n第四步，PRD v0.1：整理出 10 項第一版功能、第一版不做的範圍、使用者操作流程、AI 與資料規格、4 項成效指標草案與 9 個驗收情境，也估算約 34–60 人日的工作量。PRD 的第一版聚焦在請假、換班與可上班時間的資訊整理，替補人選推薦與自動排班列為後續評估。文件自己註明「尚未達可直接開發定版」，共列出 18 項實作前待確認事項，沒有把未決定的內容當成已確認的規格。\n\n工作方式：先確認需求再選方案，先確認流程再畫圖，最後才整理 PRD。AI 負責引導與產生草稿，確認需求、做決策與驗收仍由人負責。",
    "badge": "小組作品・虛構品牌",
    "notice": "本作品為課堂小組作品，我參與其中所有部分。「八海雲龍」為課堂案例的虛構品牌；訪談是 AI 角色模擬，不是真實企業的訪談證據；30% 的改善目標為待驗證的假設。這是需求與規格設計，沒有建置可執行的系統；PRD 為 v0.1，文件自己註明尚未完成與完成版 v4.0 的圖文核對，也不是正式的工程驗收。",
    "tools": ["ChatGPT", "draw.io"],
    "coverImage": "works/baihai-ai-workflow-prd/swimlane-final.jpg",
    "preview": [
      { "type": "image", "src": "works/baihai-ai-workflow-prd/alignment-script.jpg", "alt": "與老闆對齊需求的口述逐字稿，標出目標、痛點、範圍與衡量指標", "caption": "① 需求分析：與老闆對齊需求的口述逐字稿，標出目標、痛點、範圍與衡量指標" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/option-comparison.jpg", "alt": "A、B、C 三種排班改善方案比較表與決策：選擇 B 規則式排班加替補人選推薦", "caption": "② 方案決策：A／B／C 比較，選 B，並說明為什麼第一階段不選 A、C" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/swimlane-first.jpg", "alt": "AI 工作流泳道圖初版：員工、AI 資訊整理系統、店長三個角色，流程為輸入、擷取、檢查、補充、確認、儲存與人工審核", "caption": "③ 泳道圖初版：3 個角色，主流程已成形" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/swimlane-final.jpg", "alt": "AI 工作流泳道圖完成版 v4.0：員工、操作介面與 AI、排班資訊整理系統、店長、外部管理資料五個角色，包含驗證、門市授權、逐筆確認與例外路徑", "caption": "④ 泳道圖完成版 v4.0：5 個角色，補上驗證、門市授權、逐筆確認與例外路徑" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/prd-cover.jpg", "alt": "PRD v0.1 封面：文件版本、整理日期、文件狀態、文件依據與限制，以及專案概述", "caption": "⑤ PRD v0.1：開頭先寫清楚文件狀態、依據與限制" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/prd-mvp-scope.jpg", "alt": "PRD 的第一版必做功能表 F-01 到 F-10，以及後續評估與本次不做的範圍", "caption": "⑥ 第一版範圍：10 項功能，以及後續評估與不做的事" },
      { "type": "image", "src": "works/baihai-ai-workflow-prd/prd-open-questions.jpg", "alt": "PRD 的實作前待確認事項表 TBD-01 到 TBD-18，列出影響範圍與決定角色", "caption": "⑦ 實作前待確認事項：18 項，標明影響範圍與由誰決定" }
    ],
    "links": [
      { "label": "開啟泳道圖完成版 PDF", "url": "works/baihai-ai-workflow-prd/swimlane-final.pdf" },
      { "label": "開啟泳道圖初版 PDF", "url": "works/baihai-ai-workflow-prd/swimlane-first.pdf" }
    ],
    "completedAt": "2026-11-19"
  },
  {
    "id": "n8n-ops-automation",
    "title": "n8n 營運自動化：LINE 個人 AI 助理",
    "category": "data-automation",
    "summary": "課堂用 n8n 完成缺料通知、社群發文、情報蒐集、評論報告、AI 店長助理與排班系統轉換；課後再自己延伸出能雙向對話的 LINE 個人 AI 助理與每週評論趨勢分析。",
    "description": "這件作品記錄我在 11/23 到 11/26 的 n8n 自動化學習，分成兩部分：前半是課堂練習的六條流程，後半是課後我自己延伸的 LINE 個人 AI 助理與每週評論趨勢分析。課堂以鍋貼店為情境：先在學校電腦用 Docker 在本機跑 n8n，最後把流程搬到 n8n Cloud，每個流程都依課堂講義的步驟完成並實際測試。\n\n【第一部分：課堂練習】\n\n流程一，缺料通知（11/23）：排程讀取庫存表，用 If 判斷哪些物料低於安全庫存，再與供應商電話表合併，用 Aggregate 把多筆缺料集中成一則 LINE 通知，收到通知後測試成功。這個流程只靠固定規則，不需要 AI，課堂的重點之一，就是分清楚哪些事該用規則、哪些才需要 AI。\n\n流程二，自動行銷貼文（11/24）：每月排程，由 Gemini 依今天的臺灣日期選出尚未到的節日並寫貼文，用結構化輸出把結果固定成「節日名稱」與「貼文內容」兩個欄位；再依節日名稱到 Google Drive 找圖，合併後用 Facebook Graph API 發文，圖文成功發出。\n\n流程三，餐飲趨勢情報員（11/24 起，11/25 確認完整推播成功）：用 Firecrawl 依三組關鍵字搜尋網路資訊，先由「情報篩選員」每組挑出最多 2 則，再由「總編輯」跨組選出最有價值的 1 到 3 則與一個優先行動，最後經 LINE 通知。來源事實與 AI 建議要分開，不能捏造新聞與網址。\n\n流程四，每日顧客評論報告（11/25）：用 Apify 擷取課堂指定示範店家的 Google 商家評論，以評論編號在 Data Table 去重；先逐則分類情緒與問題，再由「顧客體驗分析顧問」彙整成整體報告，沒有新評論時走獨立分支，通知「今日無新增評論」。第一次執行收到報告、重跑同一批資料收到無新增，驗證去重有效。網站不收錄評論內容。\n\n流程五，AI 店長執行助理（11/26）：LINE 訊息透過 Webhook 進入，AI Agent 依店長的指令選擇 Google 行事曆、Google 文件與網路搜尋工具，並用 Simple Memory 保留近期對話、用訊息編號找回被引用的報告；工具說明裡限制只有明確要求時才建立文件或行事曆。已在 n8n Cloud 測試 Webhook、Agent 選工具、文件、行事曆與 LINE 回覆。教材中的圖片生成工具我沒有另外測試，不列為成果。\n\n流程六，排班系統轉換（11/26 進階練習）：用 n8n AI Assistant 搭配 Browser Use，讓 AI 讀取我先前（11/13）做的 Google Apps Script 排班網頁的所有程式，先列出每個函式在做什麼、再對應成 n8n 節點，確認後才建立流程。GAS 的接收請求改成 Webhook，依動作分流到新增假單、儲存可上班時段、下載薪資 PDF 與查詢，讀寫試算表改用 Google Sheets 節點，並提供員工網頁。這個流程已發布在 n8n Cloud 並實測可運作。\n\n【第二部分：課後自主延伸】\n\n課堂的缺料通知，是 n8n 主動推播給我；個人助理要反過來：我傳訊息給它，它要判斷我想做什麼，再回覆。11/23 學完 LINE 與 n8n 的串接後，我回家自己研究，把這個概念延伸成一個 LINE 個人 AI 助理，之後陸續優化，11/26 確認聊天記憶與引用回覆測試成功。\n\n流程設計：LINE 訊息用 Webhook 接進來，先做訊息前處理（取出文字，並判斷是不是引用了某則訊息），再由 Gemini 判斷這是哪一類，用 Switch 分流到四條路。\n\n筆記：把內容寫進 Google 試算表，再回覆「已記下」。行事曆與提醒：Gemini 解析事項與時間，時間明確才建立 Google 日曆事件；像「下週開會」這種看不出日期的，就不建立，請我再說一次。新聞：先回覆「收集中」，用 Firecrawl 搜尋、Gemini 整理後推送，並把內容存起來供之後引用。聊天：AI Agent 搭配 Simple Memory 保留最近 8 則對話；當我引用某則訊息時，會用資料表找回原文再回答。\n\n實測畫面（LINE 對話截圖）：傳「明天下午三點開會」，助理回覆「已加入行事曆」；傳「下週開會」則不建立並請我再說一次；引用助理先前的回答再追問材料，助理會依被引用的內容回答。新聞功能的對話只保留我下指令與助理回覆的部分，新聞內文不放在網站上。早期版本的提醒功能還在開發中，截圖裡也看得到那個階段。\n\n每週評論趨勢分析：課堂的每日顧客評論報告只分析當天的新評論。我在同一條工作流下方另加一條每週日 22:00 的支線：讀取已處理的評論、計算本週數據，交給 Gemini 分析趨勢，再組合成週報訊息，11/26 測試成功。這裡只呈現流程圖，不收錄完整設定。\n\n整理方式：流程分成可以展開、收合的區塊（訊息前處理、分流判斷、筆記、行事曆、新聞、聊天），先看整體架構，再看每一區的細節；分區與加說明的做法，來自課堂進階練習的便利貼技巧。\n\n這一週學到的：固定規則用 If，需要理解語意才用 AI；AI 的輸出要用結構化欄位固定格式，下一個節點才取得到值；工作流每次重跑都不會記得上一次，要用資料表保存紀錄去重；本機搬到雲端要重新授權、重建資料表；AI 產生的流程要自己逐節點驗證，不能只看圖。",
    "badge": "課堂練習＋課後延伸",
    "notice": "課堂部分依課堂講義的步驟完成，不是我獨立設計，老師的提示詞原文不放在網站上；評論來源是課堂指定的示範店家，不收錄評論內容。課後延伸的個人助理與每週趨勢分析，是我學完課堂後自己研究並測試的版本，不是正式上線的服務；LINE 對話為本人測試帳號的截圖，新聞內容已裁掉；Gateway 原始碼與完整流程設定未收錄，只呈現流程圖與測試畫面。圖片不含任何金鑰或授權資訊。",
    "tools": [
      "n8n",
      "Docker",
      "Gemini",
      "LINE OA",
      "Google Sheets",
      "Google Calendar",
      "Firecrawl",
      "Apify",
      "Facebook Graph API"
    ],
    "coverImage": "works/n8n-ops-automation/cover.png",
    "preview": [
      {
        "type": "image",
        "src": "works/n8n-ops-automation/stock-alert-flow.png",
        "alt": "缺料通知流程：排程觸發，讀取庫存與供應商電話兩張表，If 判斷低於安全庫存，Merge 合併，Aggregate 彙整，HTTP Request 發送 LINE 通知",
        "caption": "【課堂】① 缺料通知（11/23）：排程讀庫存、If 判斷、Merge 補上供應商電話、Aggregate 彙整成一則 LINE 通知；全程固定規則，不用 AI"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/facebook-post-flow.png",
        "alt": "自動行銷貼文流程：排程、Basic LLM Chain 搭配 Gemini 與結構化輸出、Edit Fields、Google Drive 搜尋與下載圖片、Merge、Facebook Graph API",
        "caption": "【課堂】② 自動行銷貼文（11/24）：Gemini 寫貼文並固定輸出欄位，Drive 找圖後合併，用 Facebook Graph API 發文"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/intel-agent-flow.png",
        "alt": "餐飲趨勢情報員流程：排程、整理三組檢索詞、Firecrawl 搜尋、情報篩選員、Aggregate、總編輯、Edit Fields、LINE 通知、寫入報告",
        "caption": "【課堂】③ 餐飲趨勢情報員（11/24～11/25）：Firecrawl 搜尋，情報篩選員與總編輯兩層 AI 分析，LINE 通知並寫入報告"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/review-report-flow.png",
        "alt": "每日顧客評論報告流程：排程、Apify 擷取評論、Data Table 去重、單則評論分析、整體顧客體驗分析、LINE 通知，以及沒有新評論的獨立分支",
        "caption": "【課堂】④ 每日顧客評論報告（11/25）：Apify 擷取、Data Table 去重、單則與整體兩階段分析，沒有新評論走獨立分支"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/store-manager-agent.png",
        "alt": "AI 店長執行助理流程：Webhook、Edit Fields、查詢資料表、AI Agent 連接 Gemini、記憶、行事曆、文件、搜尋等工具，再由 If 分成含圖與純文字的 LINE 回覆",
        "caption": "【課堂】⑤ AI 店長執行助理（11/26）：LINE Webhook 進入，AI Agent 依指令選擇行事曆、文件與搜尋工具，搭配記憶與引用查詢"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/scheduling-overview.png",
        "alt": "排班系統 n8n 工作流總覽：提供員工網頁、讀取排班資料並分流、新增假單、儲存可上班時段、產生薪資 PDF 等區塊",
        "caption": "【課堂】⑥ 排班系統轉換總覽（11/26 進階練習）：把 GAS 排班網頁轉成 n8n 工作流，依動作分成多個區塊"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/scheduling-dispatch.png",
        "alt": "排班系統的入口：接收 API 請求，讀取員工主檔、排班設定、排班表、休假申請四張表，整理請求後依動作分流",
        "caption": "【課堂】⑦ 排班系統：接收請求並讀取員工、設定、排班、休假四張表，再依動作分流"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/scheduling-payroll-pdf.png",
        "alt": "排班系統的產生薪資 PDF 區塊：讀取薪資明細、產生薪資單內容、判斷是否找到資料、上傳暫存檔、轉成 Google 文件、匯出 PDF、刪除暫存檔、回傳 PDF",
        "caption": "【課堂】⑧ 排班系統：產生薪資 PDF，從讀取明細、轉檔到匯出並回傳，最後清除暫存檔"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/scheduling-employee-page.png",
        "alt": "排班系統的提供員工網頁區塊：員工打開網頁，下載網頁程式碼，組合網頁並接上 n8n，回傳網頁",
        "caption": "【課堂】⑨ 排班系統：提供員工網頁，下載網頁程式、接上 n8n 後回傳給員工"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/overview-collapsed.png",
        "alt": "LINE 個人 AI 助理收合總覽：Webhook 接收訊息，經訊息前處理與分流判斷，分到筆記、行事曆、新聞、聊天四個區塊，另有查引用內容支線",
        "caption": "【課後延伸】⑩ 整體架構（區塊收合）：訊息進來，前處理、分流判斷，再分到筆記、行事曆、新聞、聊天"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/preprocess-routing.png",
        "alt": "訊息前處理區塊（Edit Fields、判斷是否有引用訊息）與分流判斷區塊（Gemini 判斷類型後以 Switch 分流到筆記、行事曆、新聞、聊天）",
        "caption": "【課後延伸】⑪ 前處理與分流：取出文字與引用資訊，由 Gemini 判斷類型，Switch 分流"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/notes-calendar.png",
        "alt": "筆記區塊：Append row in sheet 後回覆 LINE；行事曆區塊：Gemini 解析事項與時間，If 判斷後建立 Google 行事曆事件並回覆，或回覆提示而不建立",
        "caption": "【課後延伸】⑫ 筆記與行事曆：筆記寫入試算表；行事曆時間明確才建立事件，不明確就回覆提示"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/news-chat.png",
        "alt": "新聞區塊：先回覆收集中、組檢索詞、Firecrawl 搜尋、合併結果、Gemini 整理、LINE 推送、儲存新聞內容；聊天區塊：聊天 AI Agent 連接 Gemini 模型與聊天記憶，回覆後儲存",
        "caption": "【課後延伸】⑬ 新聞與聊天：新聞先回覆再搜尋整理；聊天用 AI Agent 加記憶，回覆後存進資料表"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/line-test-notes-calendar-wide.jpg",
        "alt": "LINE 對話截圖，左右並排：左邊是早期版本，筆記回覆已記下，但提醒與行事曆回覆功能還在開發中；右邊是後來版本，傳明天下午三點開會會加入行事曆，傳下週開會因看不出明確日期而不建立",
        "caption": "【課後延伸】⑭ LINE 實測（11/24）：左為早期版本，提醒與行事曆還在開發中；右為後來版本，時間明確就加入行事曆，「下週開會」不明確就不建立"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/line-test-news.jpg",
        "alt": "LINE 對話截圖：傳新聞，助理回覆收到並說明約一分鐘內傳送今日重點新聞；新聞內文已裁掉",
        "caption": "【課後延伸】⑮ LINE 實測（11/25）：傳「新聞」，助理先回覆「收集中」（新聞內文已裁掉）"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/line-test-chat-quote-wide.jpg",
        "alt": "LINE 對話截圖，左右並排：左邊請助理推薦三種晚餐，再追問第二種怎麼做，助理接續上下文回答；右邊引用助理先前的回答再問有哪些材料，助理根據被引用的內容回答",
        "caption": "【課後延伸】⑯ LINE 實測（11/26）：左為接續上下文的聊天；右為引用助理先前的回答再追問，助理依被引用的內容回答"
      },
      {
        "type": "image",
        "src": "works/n8n-ops-automation/weekly-trend-flow.png",
        "alt": "每週評論趨勢分析流程：每週日 22:00 觸發，讀取已處理評論，計算本週數據，交給 Gemini 做每週評論趨勢分析，組合週報訊息",
        "caption": "【課後延伸】⑰ 每週評論趨勢分析：每週日 22:00 讀取已處理評論、計算本週數據，Gemini 分析趨勢，組合週報訊息"
      }
    ],
    "links": [],
    "completedAt": "2026-11-23 ~ 2026-11-26"
  },
  {
    "id": "potstickers-ai-coding-site",
    "title": "一煎鍾情：用 AI Coding 做出的鍋貼店展示網站與訂單串接",
    "category": "product-uiux",
    "summary": "AI Coding 第一課：用 Claude Code 與 ChatGPT 做出虛構品牌的鍋貼店展示網站，發布在 GitHub Pages，可加入手機主畫面（PWA），測試訂單會寫入 Google 試算表。",
    "description": "這是 11/27 AI Coding 第一課（vibe coding）的作品：用自然語言請 AI 寫網站，再不斷提出修改要求。網站初版依老師的網站規格，用 Claude Code 生成；之後我用 Claude Code 重新設計網頁的視覺與 UI/UX，並串接訂單，網站裡的照片與 PWA 圖示則用 ChatGPT 生成。成品是虛構品牌「一煎鍾情」的鍋貼店展示網站，發布在 GitHub Pages。\n\n網站有品牌故事、菜單、購物車、冷凍禮盒、預約、門市與 FAQ。首頁有聚光燈、粒子，以及用鍋貼照片填滿的大字「煎」的動態效果；店面、品牌數據與產品規格都標示為展示內容，網站裡的照片與 PWA 圖示都是示意素材，由我用 ChatGPT 生成。\n\n訂單串接：購物車與結帳表單 → Google Apps Script 網頁應用程式 → Google 試算表 → 回傳結果顯示在網站上。後端會接收訂單、檢查格式、用商品主檔重新計算金額，再寫進「訂單」「訂單明細」「商品」三個分頁。我測試過，訂單能寫入試算表；價格重算、防止重複送單等是程式碼裡的設計，我沒有逐項測試。\n\nPWA：網站可以加入手機主畫面，像 App 一樣打開，我測試過加入主畫面成功。不過可以加入主畫面，不等於能離線下單，送出訂單仍然需要連線。\n\n這堂課學到：前端顯示「訂單已建立」不等於後端真的收到，要在試算表看到對應的訂單才算數；程式碼、版本保存（GitHub）與公開網站是三件事，合併之後還要等 Pages 部署完成；Google Apps Script 搭配試算表適合展示，正式營運要考慮配額、同時寫入與備份。\n\n課堂之後我持續調整與擴充這個網站，現在的畫面與功能已經和課堂的初版不同，這裡呈現的是目前的樣子。",
    "badge": "課堂練習・虛構品牌",
    "notice": "虛構品牌展示作品：店面、品牌數據、產品規格與地圖都是示意，網站不收款，也不是真實營業的店；訂單只會寫入示範用的試算表，請不要填真實個資。網站初版依老師的網站規格，用 Claude Code 生成，之後我重新設計並持續調整；照片為我用 ChatGPT 生成的示意素材。",
    "tools": [
      "Claude Code",
      "ChatGPT",
      "GitHub Pages",
      "Google Apps Script",
      "Google Sheets"
    ],
    "coverImage": "works/potstickers-ai-coding-site/home-hero.jpg",
    "preview": [
      {
        "type": "image",
        "src": "works/potstickers-ai-coding-site/home-hero.jpg",
        "alt": "一煎鍾情網站首頁：深色夜景背景，聚光燈與粒子，用鍋貼照片填滿的大字「煎」，以及線上點餐與探索門市按鈕",
        "caption": "① 首頁：聚光燈、粒子，以及用鍋貼照片填滿的大字「煎」"
      },
      {
        "type": "image",
        "src": "works/potstickers-ai-coding-site/menu.jpg",
        "alt": "一煎鍾情網站的菜單區：招牌鍋貼、精選水餃、湯品與飲料、經典小菜四個分類，商品卡片有照片、價格與加入購物車按鈕",
        "caption": "② 菜單：分類切換與商品卡片，每項都可以加入購物車"
      },
      {
        "type": "image",
        "src": "works/potstickers-ai-coding-site/stores.jpg",
        "alt": "一煎鍾情網站的門市區：台北旗艦店與信義概念店，顯示示範地址、營業時間、外送平台與地圖示意",
        "caption": "③ 門市：示範門市、營業時間與地圖示意，頁面標明並非真實店址"
      },
      {
        "type": "image",
        "src": "works/potstickers-ai-coding-site/pwa-icon-v2.jpg",
        "alt": "PWA 圖示預覽：深色夜景與粉藍聚光燈中，發光圓圈裡的大字「煎」，並預覽方形、圓角、圓形與縮小尺寸的樣子",
        "caption": "④ PWA 圖示：網站加入手機主畫面時顯示的圖示（用 ChatGPT 生成），預覽方形、圓角、圓形與小尺寸"
      }
    ],
    "links": [
      {
        "label": "開啟網站（GitHub Pages）",
        "url": "https://bhkisi999-tw.github.io/Potstickers/"
      }
    ],
    "completedAt": "2026-11-27"
  },
  {
    "id": "ai-coding-git-supabase-skill",
    "title": "AI Coding 第二到四課：用 Git、Supabase 與 Skill，讓 AI 在受控範圍內改專案",
    "category": "ai-agent-workflow",
    "summary": "在 VS Code 裡用 Claude Code 接手老師的鍋貼店專案：用 Git 留下每個版本、把訂單改接到 Supabase 資料庫，並把修改流程寫成 Skill，讓 AI 照規則改、用檢查與差異驗收。",
    "description": "這是 11/30 到 12/03 的 AI Coding 第二到四課：我在 VS Code 裡使用 Claude Code 擴充功能，接手老師給的鍋貼店專案，練習怎麼讓 AI 在受控的範圍內修改程式，並用版本紀錄與自動檢查驗收。這週的成果大多是流程與程式碼，所以下面用圖來呈現。\n\n第一，版本管理（11/30～12/01）：先學專案結構、本機預覽與 Git。建立第一個版本之後，我把網站標題改成 Anon Tokyo、換掉首頁圖片，每一步都留下可以回溯的版本，也練習回到舊版、開分支與合併，並請 AI 只審查最新一次提交。\n\n第二，訂單改接真正的資料庫（12/02）：我用 Claude Code 的 Plan 模式新增「訂單查詢」頁，讓客人用訂單編號查詢品項、金額、狀態與更新時間；再把訂單從 Google 試算表改接到 Supabase：建立資料表、練習資料關聯，部署 create-order 與 get-order 兩支後端並測試，最後把網站改接過去並發布。金額與訂單編號由後端決定，網站只送商品與數量，前端沒有放任何機密金鑰。管理看板與歷史訂單仍留在原本的 Google 試算表，沒有一起搬過去。\n\n第三，把修改流程寫成 Skill（12/03）：遊戲畫面看起來正常，計算卻有錯。我先對照規則書，寫下操作、實際與預期，再請 AI 只修改指定的規則檔，用 npm run check、遊戲畫面與 Diff 一起驗收，通過後才 Commit。這堂共修正了成交規則（賣完後不再超賣）、清潔費與淨利公式、說話規則、口碑規則，以及倉庫盤點與每日任務。\n\n我也用 new-customers Skill 設計了一組「大學校園」客人：趕課大二生、熬夜研究生、社團總召，各有預算、喜好、忌口與五種情境台詞；並在 Skill 裡加上自己的檢查規則與禁止事項，例如不用真實人物的名字、不抄預設客人包。最後把這些版本推上我的 GitHub。\n\n這週學到的：AI 說「完成」不等於真的完成，要用檢查、畫面與 Diff 一起驗收；Prompt 交代這次要做什麼，Skill 保存反覆可用的做法與限制；Commit 保存版本，Push 才是上傳到 GitHub。",
    "badge": "課堂練習",
    "notice": "課堂練習：專案、規則書與資料表結構由老師提供，我完成的是修改、驗收，以及設計客人的部分；老師的提示詞與規則書原文不放在網站上。圖為我依 GitHub 上的版本紀錄與專案檔案整理的示意圖，不含任何金鑰。",
    "tools": [
      "VS Code",
      "Claude Code",
      "Git",
      "GitHub",
      "Supabase",
      "Node.js"
    ],
    "coverImage": "works/ai-coding-git-supabase-skill/order-flow.svg",
    "preview": [
      {
        "type": "image",
        "src": "works/ai-coding-git-supabase-skill/order-flow.svg",
        "alt": "訂單流程圖：客人的網站只送商品與數量，經 create-order 建立訂單、經 get-order 查詢訂單，資料存在 Supabase 資料庫的 orders、order_items、stores、products",
        "caption": "① 訂單怎麼從網站走到資料庫（12/02）：金額與編號由後端決定，網站只送商品與數量"
      },
      {
        "type": "image",
        "src": "works/ai-coding-git-supabase-skill/version-timeline.svg",
        "alt": "版本時間線：11/30 第一次存檔、12/01 改店名與換首頁圖片、12/02 送單與查詢改接 Supabase、12/03 七次版本，並列出七次版本的內容",
        "caption": "② 每一步都留下可回溯的版本（11/30～12/03）：12/03 共 7 次版本"
      },
      {
        "type": "image",
        "src": "works/ai-coding-git-supabase-skill/controlled-workflow.svg",
        "alt": "讓 AI 在受控範圍內修改的八個步驟：對照規則書、重現問題、限定範圍的計畫、AI 修改、自動檢查、實際畫面、檢查 Diff、Commit 並上傳 GitHub",
        "caption": "③ 讓 AI 在受控範圍內修改（12/03）：先讀規則、先給計畫，用檢查、畫面與 Diff 驗收"
      },
      {
        "type": "image",
        "src": "works/ai-coding-git-supabase-skill/custom-customers.svg",
        "alt": "三位自訂客人：趕課大二生預算 60、熬夜研究生預算 95、社團總召預算 110，各有想吃的菜、討厭的菜與台詞",
        "caption": "④ 我設計的三位大學校園客人：有預算、喜好、忌口與情境台詞"
      }
    ],
    "links": [],
    "completedAt": "2026-11-30 ~ 2026-12-03"
  },
  {
    "id": "goutie-ai-manager-experiment",
    "title": "AI Agent 實作：AI 店長、錄製 Skill 與排程任務",
    "category": "ai-agent-workflow",
    "summary": "三種把工作交給 AI 的方式：交辦 AI 店長做策略實驗、示範一次讓它學成 Skill、設定排程每天自動執行。",
    "description": "【AI 店長：交辦一段指令】12/07 在老師提供的鍋貼店遊戲專案上，我請 AI 店長從 Memory MCP 找回上次紀錄，再做五版新策略並實際玩一次。它回報最好的一版（第 8 版，v8）跑完五天遊戲日，結果與試算一致；只剩第 2 天紅茶缺貨。定價和宣傳費還沒測，所以只是目前最好的一版，不是最佳解。\n\n【錄製 Skill：示範一次】12/09 我錄了約 35 秒的扭蛋操作，由 Claude 整理出 /lucky-life-gacha-demo 的內容：設定在提到「扭蛋」時照流程測試 Lucky Life 狐狸小屋，並限定不輸入帳密、不發布、不上傳（尚未實測）。\n\n【排程任務：定時執行】12/09 的另一份作業：在 ChatGPT 的排程任務「AI 網頁設計｜進階設計與品質審查」，設定每天上午 10:00 提供三項進階知識。",
    "badge": "課堂練習",
    "notice": "遊戲專案與規則由老師提供，我完成的是課堂操作與交辦；策略數字來自 AI 店長的執行回報。",
    "tools": [
      "Claude Code",
      "chrome-devtools MCP",
      "Memory MCP",
      "Claude 錄製 Skill",
      "ChatGPT 排程任務"
    ],
    "coverImage": "works/goutie-ai-manager-experiment/cover.png",
    "preview": [
      {
        "type": "image",
        "src": "works/goutie-ai-manager-experiment/cover.png",
        "alt": "流程圖：AI 店長策略實驗、錄製 Skill、排程任務",
        "caption": "三種把工作交給 AI 的方式"
      },
      {
        "type": "image",
        "src": "works/goutie-ai-manager-experiment/store-manager.jpg",
        "alt": "AI 店長回報瀏覽器驗證結果與尚未確認的事項",
        "caption": "12/07　AI 店長的回報：做到什麼、還沒確認什麼"
      },
      {
        "type": "image",
        "src": "works/goutie-ai-manager-experiment/record-skill.jpg",
        "alt": "lucky-life-gacha-demo Skill 的觸發條件、目標與限制",
        "caption": "12/09　錄製示範後整理出的 Skill"
      },
      {
        "type": "image",
        "src": "works/goutie-ai-manager-experiment/schedule-task.jpg",
        "alt": "排程任務設定：每天上午 10:00 重複執行",
        "caption": "12/09　每天上午 10:00 的排程任務"
      }
    ],
    "links": [],
    "completedAt": "2026-12-07 ~ 2026-12-09"
  },
  {
    "id": "lucky-life-before",
    "title": "Lucky Life 專題前：人生扭蛋任務平台",
    "category": "product-uiux",
    "summary": "改版前的 Lucky Life：抽一顆扭蛋接一個小任務，完成回報後領幸運幣、換示範優惠。",
    "description": "【想解決什麼】待辦清單容易讓人拖著不做。改成「抽一顆扭蛋、接一個今天就能完成的小任務」，做完領幸運幣，再換示範優惠。\n\n【我的角色】主視覺與扭蛋機頁面：創意發想、需求決策、成果驗收，並審核團隊的修改。視覺修改一律先做 2～4 個示意選項，選定後才改程式；任務頁與錢包頁由組員分工製作，再統一成同一套視覺。\n\n【入口與偏好】獨立的入口頁，按一下直接進入試玩（不需登入 LINE）；第一次使用先選興趣偏好：主題做成五張發光小卡，時間與推薦方式用水晶滑軌，儲存後就能抽第一顆扭蛋。\n\n【扭蛋機首頁】透明水晶扭蛋機、打字機主標題、每日簽到，以及抽取規則、試玩偏好、情境試玩三個視窗。\n\n【抽扭蛋動畫】扭蛋在球罩裡翻滾、轉鈕與三個齒輪轉動、扭蛋掉出彈跳、放大閃光後打開成任務卡，並加上金狐揭曉動畫；依普通、稀有、限定三種稀有度換扭蛋造型與光色。零件分開生圖再用程式組合，取代整台搖晃的做法。\n\n【任務流程】抽到任務 → 回報成果 → 確認提交 → 領取幸運幣。首次使用另有職涯情境練習與 5 分鐘報到提醒練習，完成後可在成果頁回看原文與完成日期。\n\n【任務、錢包與成果】我的任務看進度；幸運幣錢包兌換示範券，兌換與核銷前會再確認一次；我的成果累積能力紀錄與成長徽章。\n\n【視覺系統】深紫黑底配水晶切面格紋與稜光流線；卡片為切角水晶加彩虹細邊，依功能分色（金：簽到、紫：偏好、青：規則、粉：AI）；支援 3D 傾斜、按壓星星回饋，整站字級統一為 6 種。\n\n【手機版】同一套流程在手機上完整操作：扭蛋機維持大尺寸，底部導覽依頁面區分選中樣式。\n\n以上是 2026-12-06 前端大改前的版本。",
    "badge": "課堂專題・虛構品牌",
    "notice": "團隊專題，程式以組員製作的雛形為基礎，前端視覺與呈現由我主導。頁面中的公司、課程、點數與優惠券皆為示範，非官方合作；扭蛋機與角色等圖片以 AI 生成。截圖為事後開啟改版前版本拍攝，畫面上的日期是拍攝日。",
    "tools": [
      "Claude Code",
      "ChatGPT",
      "GitHub"
    ],
    "coverImage": "works/lucky-life-before/cover.jpg",
    "preview": [
      {
        "type": "image",
        "src": "works/lucky-life-before/first-page.jpg",
        "alt": "改版前第一個畫面：扭蛋機與進入試玩按鈕",
        "caption": "第一個畫面：扭蛋機入口"
      },
      {
        "type": "video",
        "src": "works/lucky-life-before/gacha.mp4",
        "caption": "抽扭蛋動畫（桌面版）",
        "poster": "works/lucky-life-before/gacha-poster.jpg"
      },
      {
        "type": "video",
        "src": "works/lucky-life-before/gacha-mobile.mp4",
        "caption": "抽扭蛋動畫（手機版）",
        "poster": "works/lucky-life-before/gacha-mobile-poster.jpg"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/prefs.jpg",
        "alt": "興趣偏好設定",
        "caption": "興趣偏好設定"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/rules.jpg",
        "alt": "抽取與點數規則",
        "caption": "抽取與點數規則"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/claim.jpg",
        "alt": "任務完成，領取幸運幣",
        "caption": "任務完成，領取幸運幣"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/missions.jpg",
        "alt": "我的任務與成就徽章",
        "caption": "我的任務與成就徽章"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/wallet.jpg",
        "alt": "幸運幣錢包與示範優惠",
        "caption": "幸運幣錢包與示範優惠"
      },
      {
        "type": "image",
        "src": "works/lucky-life-before/results.jpg",
        "alt": "我的成果",
        "caption": "我的成果"
      }
    ],
    "links": [
      {
        "label": "開啟 Lucky Life 第一階段網站",
        "url": "https://bhkisi999-tw.github.io/Lucky-Life-V1/"
      }
    ],
    "completedAt": "2026-12-01 ~ 2026-12-06"
  },
  {
    "id": "lucky-life-after",
    "title": "Lucky Life 專題後：AI 行銷實戰練習平台",
    "category": "product-uiux",
    "summary": "大改版：每次練習一件行銷工作，留下可重複使用的 AI Skill，累積收藏布置狐狸小屋。",
    "description": "【為什麼大改】改版前是「抽一個生活小任務、領幸運幣換優惠」。改版後把目標收斂成一件事：讓行銷新人練一次真的工作，並留下看得到、下次還能用的成果。標語是「今天，練習一份工作」。\n\n【兩種身分】進站先選示範身分：學員做練習、交作品、抽收藏；培訓單位看班級成效與學員作品。不需登入，身分可隨時切換。\n\n【六個行銷技能】顧客回饋洞察、品牌社群文案、搜尋意圖內容簡報、UTM 追蹤連結、廣告週報、單一變因 A/B 測試。每個都有 15 分鐘與 30 分鐘版，先做短版，再補做長版。\n\n【AI 實戰工作台】四步走完：理解情境 → 組裝指令 → 執行與驗證 → 儲存 Skill。素材附原始 ID，要回頭查證 AI 有沒有數錯；漏填時在欄位旁直接提示。站內的 AI 是規則模擬，不是即時模型。\n\n【成果留得下來】提交後自動產生 AI Skill 卡，寫明角色、輸入、目標、規則、輸出、限制與驗算規則，可一鍵複製重複使用；「我的成果」回看作品、省時摘要與成果樹。\n\n【扭蛋當回饋】每練習 15 分鐘得到 1 次抽取，最多 12 次；12 件抽取收藏加 4 件固定解鎖，另有 15 個依真實紀錄點亮的徽章。\n\n【狐狸小屋】抽到的飾品分成穿戴、擺設、地毯、背景，點小圖就換上；穿上藍色披風後點一下狐狸，牠會跳起來（隱藏互動）。\n\n【培訓單位儀表板】節省工時、時間節省率、自動檢查通過率、已提交作品，全部由作品紀錄計算；工時是學員自報、尚未驗證，沒有資料就顯示「尚無資料」。\n\n【介面與手機版】深色側欄配淺色工作區，字級隨螢幕縮放；手機改為底部導覽，主要流程都能操作。\n\n【怎麼做的】我決定方向、版面與驗收標準；Claude Code 寫程式、跑測試並用 GitHub PR 合併，ChatGPT 生成飾品與場景圖片。",
    "badge": "課堂專題・虛構品牌",
    "notice": "團隊專題，前端由我主導完成改版。學員、公司與數字皆為示範資料，非官方合作；飾品與場景圖片以 AI 生成。",
    "tools": [
      "Claude Code",
      "ChatGPT",
      "GitHub"
    ],
    "coverImage": "works/lucky-life-after/cover.jpg",
    "preview": [
      {
        "type": "image",
        "src": "works/lucky-life-after/identity.jpg",
        "alt": "第一個畫面：選擇身分（學員／培訓單位）",
        "caption": "第一個畫面：選擇身分（學員／培訓單位）"
      },
      {
        "type": "video",
        "src": "works/lucky-life-after/gacha-fox.mp4",
        "caption": "抽扭蛋到狐狸跳起",
        "poster": "works/lucky-life-after/gacha-fox-poster.jpg"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/cover.jpg",
        "alt": "學員首頁",
        "caption": "學員首頁"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/scenario.jpg",
        "alt": "工作情境與練習素材",
        "caption": "工作情境與練習素材"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/workbench-start.jpg",
        "alt": "AI 實戰工作台：第 1 步",
        "caption": "AI 實戰工作台：第 1 步"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/skill-saved.jpg",
        "alt": "儲存下來的 AI Skill",
        "caption": "儲存下來的 AI Skill"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/cards.jpg",
        "alt": "六張工作流程卡",
        "caption": "六張工作流程卡"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/card.jpg",
        "alt": "單張 AI Skill 卡",
        "caption": "單張 AI Skill 卡"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/my-results.jpg",
        "alt": "我的成果",
        "caption": "我的成果"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/accessories.jpg",
        "alt": "收藏飾品",
        "caption": "收藏飾品"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/trainer-overview.jpg",
        "alt": "培訓成效總覽（示範資料）",
        "caption": "培訓成效總覽（示範資料）"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/trainer-works.jpg",
        "alt": "培訓單位看學員作品",
        "caption": "培訓單位看學員作品"
      },
      {
        "type": "image",
        "src": "works/lucky-life-after/mobile.jpg",
        "alt": "手機版",
        "caption": "手機版"
      }
    ],
    "links": [
      {
        "label": "開啟 Lucky Life 網站",
        "url": "https://bhkisi999-tw.github.io/Lucky-Life-V2/"
      }
    ],
    "completedAt": "2026-12-07 ~ 2026-12-10"
  },
  {
    "id": "lucky-life-film",
    "title": "Lucky Life 產品介紹片：60 秒",
    "category": "brand-content",
    "summary": "職場 AI 技能培訓平台的 60 秒產品介紹片：企劃、文案、視覺風格、配音到驗收由我負責。",
    "description": "我為職場 AI 技能培訓平台 Lucky Life 製作 60 秒產品介紹片（1920×1080、24 fps，繁體中文旁白與字幕），從企劃、文案、視覺風格、配音到驗收全程由我負責，並運用 AI（Claude Code 搭配 lemo-opuscar 影片工具）錄下網站操作、撰寫動畫程式與合成影片。\n\n【1｜錄製網站素材】我開出錄製清單（檔名、操作步驟、秒數、解析度），由 AI 用獨立的瀏覽器操作正式網站並錄影：學員首頁、實戰工作台、提交作品、扭蛋與狐狸換裝、培訓端儀表板與學員作品、單元 5 完整流程。之後依需要補拍，例如加入「點狐狸會跳動」的彩蛋。\n\n【2｜企劃與分鏡】主軸是一家傳統行銷公司的行銷部，被 Lucky Life 解救。比較單一旅程、新舊並排、倒數清單三種敘事後採用單一旅程：開場承諾 → 痛點 → 產品登場 → 單元 5 完整示範 → 作品留下與扭蛋 → 主張收尾。網站畫面只用真實錄影，不畫假介面；示範數據不入鏡，避免看起來像成效宣稱。\n\n【3｜改版：暗色科技 → 暖色手繪紙面】開場句從多個提案中選定「15 分鐘，練出自己的 AI 工作流」；看過多種風格示意圖後選「手繪圈選」。定下視覺規則：麥克筆代表解決，鉛筆代表問題。配色是奶油紙面、深咖啡文字、珊瑚橘重點。\n\n【4｜配音】我用 CapCut 文字朗讀生成旁白，兩種聲線交替：承諾與解決用 Hebo、痛點用菲菲，聲音換手就是劇情轉折。AI 量出每句實際秒數，再讓畫面與字幕對齊。\n\n【5｜動畫、配樂與合成】以程式繪製紙面、便利貼、麥克筆與轉場，把網站錄影嵌進圓角視窗；配樂與音效同樣由程式生成，以 120 BPM 對拍，旁白出現時音樂自動壓低，最後輸出影片與 .srt 字幕檔。\n\n【6｜看片與修改】看預覽後回饋再修改：圈選太像塗鴉就重畫；標示框切到文字，改做六種樣式比較，選定「實線框加脈衝」。\n\n【我負責的部分】產品訊息、敘事結構與開場文案；視覺風格與細節的挑選；素材錄製清單與分鏡；旁白配音生成；看片、修改與最終驗收。",
    "badge": "課堂專題・虛構品牌",
    "notice": "影片中的學員、公司與活動皆為虛構示範資料。旁白為 CapCut 合成語音。配樂取樣：Salamander Grand Piano V3，作者 Alexander Holm，CC BY 3.0（https://creativecommons.org/licenses/by/3.0/），經編曲合成使用；VS Chamber Orchestra CE、VCSL（CC0）。字型：Inter、Noto Sans TC、JetBrains Mono（SIL OFL 1.1）。Lucky Life 為團隊專題，本片由我製作；影片中的角色、扭蛋與飾品圖片以 AI 生成，非官方合作。",
    "tools": [
      "Claude Code",
      "Lemo-Opuscar",
      "CapCut"
    ],
    "coverImage": "works/lucky-life-film/cover.jpg",
    "preview": [
      {
        "type": "video",
        "src": "works/lucky-life-film/film.mp4",
        "caption": "60 秒成品（暖色版）",
        "poster": "works/lucky-life-film/cover.jpg"
      }
    ],
    "links": [],
    "completedAt": "2026-12-09"
  }
];
