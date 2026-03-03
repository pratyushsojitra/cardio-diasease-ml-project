# How to Run the Project

## 1. Prerequisites
- Python (installed as `py` command)
- Node.js (installed as `npm` command)

## 2. Setup
Open a terminal in the root directory and run:
```bash
py -m pip install -r requirements.txt
cd frontend
npm install
cd ..
```

## 3. Running the Application
You need to run both the backend and frontend servers.

### Option A: Using Batch Scripts (Double-click)
1. Double-click `start_backend.bat`. Keep this window open.
2. Double-click `start_frontend.bat`. Keep this window open.
3. Open the browser to the URL shown in the frontend window (usually `http://localhost:5173`).

### Option B: Using Terminal
**Backend:**
```bash
py -m uvicorn api:app --reload
```

**Frontend:**
```bash
cd frontend
npm run dev
```
