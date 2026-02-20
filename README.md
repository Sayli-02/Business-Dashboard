# Multi-Agent BI Dashboard

A production-ready Business Intelligence dashboard powered by specialized AI agents for HR, Finance, Sales, Marketing, and Operations.

## 🚀 Features

- **Multi-Agent Architecture**: Each department has a dedicated AI agent analyzing its dataset.
- **Global Intelligence Query**: Ask cross-department questions and get aggregated insights.
- **Advanced Analytics**:
    - Anomaly Detection (Isolation Forest)
    - Forecasting (Prophet)
    - Performance Attribution (Random Forest Feature Importance)
- **Modern UI**: Built with React, Tailwind CSS, and Recharts.
- **Synthetic Data**: Comes with a data generation script for demonstration.

## 🛠 Tech Stack

- **Backend**: FastAPI, Scikit-learn, Prophet, Pandas, NumPy.
- **Frontend**: React, Vite, Tailwind CSS, Recharts, Lucide React.

## 🏃 Getting Started

### Backend Setup

1. Navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Generate synthetic data:
   ```bash
   python app/utils/generate_data.py
   ```
4. Start the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend Setup

1. Navigate to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## 🐳 Docker Deployment

You can run the backend using Docker:
```bash
docker build -t bi-agent-backend ./backend
docker run -p 8000:8000 bi-agent-backend
```

## 📊 Sample Queries

- "Why are profits down this quarter?"
- "Analyze attrition risk for next month."
- "What is the correlation between marketing spend and sales conversion?"
