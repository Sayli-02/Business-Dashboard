import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import pydantic
try:
    from .agents.department_agents import HRAgent, FinanceAgent, SalesAgent, MarketingAgent, OperationsAgent
except ImportError:
    from agents.department_agents import HRAgent, FinanceAgent, SalesAgent, MarketingAgent, OperationsAgent

app = FastAPI(title="Multi-Agent BI Dashboard API")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Agents
agents = {
    "hr": HRAgent(),
    "finance": FinanceAgent(),
    "sales": SalesAgent(),
    "marketing": MarketingAgent(),
    "operations": OperationsAgent()
}

@app.get("/")
async def root():
    return {"message": "Multi-Agent BI Dashboard API is running"}

@app.get("/query")
async def process_query(q: str = Query(..., description="The user query to be processed by all agents")):
    results = {}
    for name, agent in agents.items():
        results[name] = agent.analyze_query(q)
    
    # Simple cross-department intelligence: overall risk and correlation logic could go here
    overall_risk = sum(r['risk_score'] for r in results.values()) / len(results)
    
    return {
        "query": q,
        "results": results,
        "overall_risk_score": round(overall_risk, 2),
        "status": "success"
    }

@app.get("/kpi-summary")
async def get_kpi_summary():
    summary = {}
    for name, agent in agents.items():
        summary[name] = agent.get_latest_kpis()
    return summary

@app.get("/department/{name}")
async def get_department_data(name: str):
    name = name.lower()
    if name in agents:
        return agents[name].analyze_query("General status check")
    return {"error": "Department not found"}, 404

@app.get("/forecast/{department}/{metric}")
async def get_forecast(department: str, metric: str, periods: int = 30):
    department = department.lower()
    if department in agents:
        agent = agents[department]
        if metric in agent.df.columns:
            forecast = agent.forecast_kpi(metric, periods)
            return {"department": department, "metric": metric, "forecast": forecast}
        return {"error": f"Metric {metric} not found in {department}"}, 400
    return {"error": "Department not found"}, 404

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
