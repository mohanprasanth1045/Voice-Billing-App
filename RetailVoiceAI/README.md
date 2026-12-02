# RetailVoice AI — Frontend + Backend

## Folder structure

```text
RetailVoiceAI/
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── bootstrap.js
│       └── app.js
├── backend/
│   ├── server.js
│   ├── package.json
│   └── data/
│       └── retailvoice.json
└── README.md
```

## Run the project

1. Install **Node.js** (LTS).
2. Open this `RetailVoiceAI` main folder in VS Code.
3. Open Terminal and run:

   ```bash
   cd backend
   npm install
   npm start
   ```

4. Open **http://localhost:5000** in your browser.

The Node/Express backend serves the frontend and exposes:
- `GET /api/health` — backend status
- `GET /api/data` — load saved app data
- `PUT /api/data/:key` — save a data collection

The frontend first tries to load saved backend data. Changes saved by the app are stored in the browser and synchronized to the backend when it is reachable. If the backend is unavailable, the frontend continues using browser local storage.

## Important
- The original RetailVoice AI screens and app logic are kept in `frontend/`.
- Backend data is stored in `backend/data/retailvoice.json` (for a student/demo project). This JSON-file storage is suitable for local development, not multi-user production deployment.
- Do not open `index.html` directly if you want backend synchronization; start the backend and use `http://localhost:5000`.
