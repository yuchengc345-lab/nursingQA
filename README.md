# AI 動畫生成工作流網站（MVP）

## 功能概覽
- 輸入 prompt 後，觸發完整 AI 工作流：
  1. Gemini 生成腳本
  2. 拆分 scenes
  3. Nano Banana 逐場景產圖
  4. Seedance 合成影片
- 前端提供 step-by-step loading 進度、圖片預覽與影片播放。
- 後端以 async queue 執行背景任務，並透過 `/status/:id` 提供進度查詢。

## 專案結構
```bash
.
├── api/
│   ├── geminiService.js
│   ├── httpClient.js
│   ├── nanoBananaService.js
│   ├── seedanceService.js
│   └── workflowOrchestrator.js
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── config/env.js
│       ├── lib/AppError.js
│       ├── middleware/
│       │   ├── errorHandler.js
│       │   └── notFound.js
│       ├── routes/generate.js
│       ├── services/
│       │   ├── jobStore.js
│       │   ├── taskQueue.js
│       │   └── workflow.js
│       ├── utils/asyncHandler.js
│       └── server.js
└── frontend/
    ├── .env.example
    ├── package.json
    └── src/
        ├── App.jsx
        ├── components/ProgressSteps.jsx
        ├── hooks/useGenerateWorkflow.js
        ├── services/apiClient.js
        └── ...
```

## API
### POST /generate
Request:
```json
{ "prompt": "未來東京機械貓冒險" }
```
Response (202):
```json
{ "id": "job-id", "status": "queued" }
```

### GET /status/:id
Response:
```json
{
  "id": "job-id",
  "status": "running",
  "step": "generating_images",
  "progress": 66,
  "script": "...",
  "images": ["..."],
  "videoUrl": ""
}
```

## 一鍵啟動（推薦）
```bash
cd /workspace/nursingQA
npm run dev
```

這個指令會自動：
- 檢查並建立 `backend/.env`、`frontend/.env`（若不存在）
- 安裝 backend/frontend 依賴（若 `node_modules` 不存在）
- 同時啟動 backend + frontend

按 `Ctrl + C` 會同時關閉兩個服務。

## Backend 啟動
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## Frontend 啟動
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 環境變數
### backend/.env
```env
PORT=3001
FRONTEND_ORIGIN=http://localhost:5173
QUEUE_CONCURRENCY=2
GEMINI_API_KEY=...
NANO_BANANA_API_KEY=...
SEEDANCE_API_KEY=...
GEMINI_MODEL=gemini-2.0-flash
```

### frontend/.env
```env
VITE_API_BASE_URL=http://localhost:3001
```

> 未設定第三方 API key 時，系統會使用 mock fallback 讓流程可本機測試。
