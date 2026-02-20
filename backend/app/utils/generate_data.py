import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import os

def generate_hr_data(rows=1000):
    np.random.seed(42)
    dates = [datetime(2023, 1, 1) + timedelta(days=x) for x in range(rows)]
    data = {
        'date': dates,
        'attrition_rate': np.random.uniform(0.05, 0.2, rows),
        'hiring_cost': np.random.uniform(3000, 8000, rows),
        'productivity_index': np.random.uniform(60, 100, rows),
        'employee_satisfaction': np.random.uniform(1, 5, rows),
        'training_hours': np.random.randint(2, 20, rows)
    }
    return pd.DataFrame(data)

def generate_finance_data(rows=1000):
    np.random.seed(43)
    dates = [datetime(2023, 1, 1) + timedelta(days=x) for x in range(rows)]
    data = {
        'date': dates,
        'revenue': np.random.uniform(50000, 150000, rows),
        'net_profit_margin': np.random.uniform(0.1, 0.25, rows),
        'cash_flow': np.random.uniform(20000, 80000, rows),
        'operating_expenses': np.random.uniform(30000, 70000, rows),
        'debt_to_equity': np.random.uniform(0.1, 0.8, rows)
    }
    return pd.DataFrame(data)

def generate_sales_data(rows=1000):
    np.random.seed(44)
    dates = [datetime(2023, 1, 1) + timedelta(days=x) for x in range(rows)]
    data = {
        'date': dates,
        'conversion_rate': np.random.uniform(0.02, 0.1, rows),
        'revenue_per_region': np.random.uniform(10000, 50000, rows),
        'target_achievement': np.random.uniform(70, 120, rows),
        'customer_acquisition_cost': np.random.uniform(50, 300, rows),
        'avg_deal_size': np.random.uniform(500, 5000, rows)
    }
    return pd.DataFrame(data)

def generate_marketing_data(rows=1000):
    np.random.seed(45)
    dates = [datetime(2023, 1, 1) + timedelta(days=x) for x in range(rows)]
    data = {
        'date': dates,
        'roi': np.random.uniform(2.0, 5.0, rows),
        'customer_acquisition_cost': np.random.uniform(40, 200, rows),
        'engagement_rate': np.random.uniform(0.01, 0.08, rows),
        'ad_spend': np.random.uniform(5000, 20000, rows),
        'leads_generated': np.random.randint(100, 1000, rows)
    }
    return pd.DataFrame(data)

def generate_operations_data(rows=1000):
    np.random.seed(46)
    dates = [datetime(2023, 1, 1) + timedelta(days=x) for x in range(rows)]
    data = {
        'date': dates,
        'supply_chain_delay': np.random.uniform(0, 5, rows),
        'efficiency_score': np.random.uniform(0.7, 0.98, rows),
        'inventory_turnover': np.random.uniform(4, 12, rows),
        'unplanned_downtime': np.random.uniform(0, 10, rows),
        'production_volume': np.random.randint(1000, 5000, rows)
    }
    return pd.DataFrame(data)

def save_data():
    data_dir = 'backend/app/data'
    os.makedirs(data_dir, exist_ok=True)
    
    generate_hr_data().to_csv(f'{data_dir}/hr.csv', index=False)
    generate_finance_data().to_csv(f'{data_dir}/finance.csv', index=False)
    generate_sales_data().to_csv(f'{data_dir}/sales.csv', index=False)
    generate_marketing_data().to_csv(f'{data_dir}/marketing.csv', index=False)
    generate_operations_data().to_csv(f'{data_dir}/operations.csv', index=False)
    print("Synthetic data generated successfully.")

if __name__ == "__main__":
    save_data()
