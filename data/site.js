/*
 * 網站設定與作品分類定義
 * ------------------------------------------------------------
 * - site：網站標題與簡介文字。
 * - categories：所有「可能用到」的分類。網站只會顯示「至少有一件作品」的分類，
 *   沒有作品的分類會自動隱藏，不會出現在畫面上。
 * - 分類順序 = 網站上顯示的順序。可自由修改 label / description。
 * - 作品的 category 欄位必須填這裡的 id。
 */
window.PORTFOLIO_SITE = {
  brand: "AI 實戰作品集",
  brandEn: "AI Practice Portfolio",
  tagline: "從企畫、品牌、短影音，到自動化流程與雲端系統的 AI 實戰紀錄",
  footerNote: "作品持續更新中"
};

window.PORTFOLIO_CATEGORIES = [
  { id: "product-uiux",      label: "產品設計與 UI/UX",   description: "可用性測試、Figma 原型、需求與 PRD、網站與系統介面" },
  { id: "business-pitch",    label: "商業企劃與提案",     description: "募資簡報、活動企劃、商業模式分析" },
  { id: "brand-content",     label: "品牌與影音內容",     description: "品牌視覺、短影音、產品介紹片、AI 社群內容" },
  { id: "data-automation",   label: "自動化與資料系統",   description: "智慧試算表、VBA 報表、n8n 流程、資料架構" },
  { id: "ai-agent-workflow", label: "AI 工作流與 Agent",  description: "AI Coding 流程、Skill、AI Agent 與排程任務" }
];
