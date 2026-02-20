import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

export const getGlobalQuery = (query) => api.get(`/query?q=${encodeURIComponent(query)}`);
export const getKpiSummary = () => api.get('/kpi-summary');
export const getDepartmentData = (name) => api.get(`/department/${name}`);
export const getForecast = (dept, metric) => api.get(`/forecast/${dept}/${metric}`);

export default api;
