try:
    from .base_agent import BaseAgent
except ImportError:
    from base_agent import BaseAgent

class HRAgent(BaseAgent):
    def __init__(self, data_path='backend/app/data/hr.csv'):
        super().__init__("HR", data_path)

class FinanceAgent(BaseAgent):
    def __init__(self, data_path='backend/app/data/finance.csv'):
        super().__init__("Finance", data_path)

class SalesAgent(BaseAgent):
    def __init__(self, data_path='backend/app/data/sales.csv'):
        super().__init__("Sales", data_path)

class MarketingAgent(BaseAgent):
    def __init__(self, data_path='backend/app/data/marketing.csv'):
        super().__init__("Marketing", data_path)

class OperationsAgent(BaseAgent):
    def __init__(self, data_path='backend/app/data/operations.csv'):
        super().__init__("Operations", data_path)
