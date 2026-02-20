import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, IsolationForest
import json
import os

class BaseAgent:
    def __init__(self, department_name, data_path):
        self.department_name = department_name
        self.data_path = data_path
        self.df = self.load_data()
        self.model = None

    def load_data(self):
        if os.path.exists(self.data_path):
            df = pd.read_csv(self.data_path)
            df['date'] = pd.to_datetime(df['date'])
            return df
        else:
            raise FileNotFoundError(f"Data file not found at {self.data_path}")

    def get_latest_kpis(self):
        latest_row = self.df.iloc[-1]
        return latest_row.to_dict()

    def detect_anomalies(self, feature):
        data = self.df[[feature]].values
        iso_forest = IsolationForest(contamination=0.05, random_state=42)
        anomalies = iso_forest.fit_predict(data)
        anomaly_indices = np.where(anomalies == -1)[0]
        return self.df.iloc[anomaly_indices].to_dict('records')

    def forecast_kpi(self, feature, periods=30):
        try:
            from prophet import Prophet
            forecast_df = self.df[['date', feature]].rename(columns={'date': 'ds', feature: 'y'})
            m = Prophet()
            m.fit(forecast_df)
            future = m.make_future_dataframe(periods=periods)
            forecast = m.predict(future)
            return forecast[['ds', 'yhat', 'yhat_lower', 'yhat_upper']].tail(periods).to_dict('records')
        except ImportError:
            # Fallback if Prophet is not installed
            print("Prophet not installed, skipping forecast.")
            return []

    def get_feature_importance(self, target_col):
        X = self.df.select_dtypes(include=[np.number]).drop(columns=[target_col])
        y = self.df[target_col]
        rf = RandomForestRegressor(n_estimators=100, random_state=42)
        rf.fit(X, y)
        importances = dict(zip(X.columns, rf.feature_importances_))
        return dict(sorted(importances.items(), key=lambda item: item[1], reverse=True))

    def analyze_query(self, query):
        # Placeholder for basic keyword-based query processing
        # In a real scenario, this would use an LLM or more advanced NLP
        kpis = self.get_latest_kpis()
        insights = [f"Analyzing {self.department_name} for query: '{query}'"]
        risk_score = np.random.uniform(0, 1) # Placeholder
        
        return {
            "department": self.department_name,
            "kpis": kpis,
            "insights": insights,
            "risk_score": round(risk_score, 2),
            "trend": self.df.tail(30).to_dict('records'),
            "anomalies": self.detect_anomalies(list(kpis.keys())[1]), # Just pick one for demo
            "feature_importance": self.get_feature_importance(list(kpis.keys())[1]) # Just pick one for demo
        }
