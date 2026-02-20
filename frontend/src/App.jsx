import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard, Users, Landmark, ShoppingCart, BarChart3, Settings, Search, AlertTriangle,
    TrendingUp, Bell, ChevronDown, Menu, ArrowRight, PlayCircle, Filter,
    Layers, Activity, Globe, Zap, ShieldCheck, Cpu,
    Monitor, Database, Share2, Terminal
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart,
    Bar, Cell, PieChart, Pie, Legend, LineChart, Line, ComposedChart
} from 'recharts';
import { getKpiSummary, getGlobalQuery, getDepartmentData } from './services/api';
import DepartmentDetail from './components/DepartmentDetail';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex items-center space-x-3 w-full p-4 my-1.5 rounded-2xl transition-all duration-300 relative group overflow-hidden ${active ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/30' : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'}`}
    >
        {active && <div className="sidebar-active-pill" />}
        <Icon size={20} className={`relative z-10 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
        <span className="font-bold text-xs tracking-widest uppercase relative z-10">{label}</span>
        {!active && <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>}
    </button>
);

const App = () => {
    const [activeTab, setActiveTab] = useState('Overview');
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState(null);
    const [kpis, setKpis] = useState(null);
    const [activeData, setActiveData] = useState(null);

    useEffect(() => {
        fetchKpis();
    }, []);

    useEffect(() => {
        if (activeTab !== 'Overview') {
            fetchDepartmentData(activeTab);
        }
    }, [activeTab]);

    const fetchKpis = async () => {
        try {
            const resp = await getKpiSummary();
            setKpis(resp.data);
        } catch (err) {
            console.error("Failed to fetch KPIs", err);
        }
    };

    const fetchDepartmentData = async (name) => {
        setLoading(true);
        try {
            const resp = await getDepartmentData(name);
            setActiveData(resp.data);
        } catch (err) {
            console.error(`Failed to fetch ${name} data`, err);
        } finally {
            setTimeout(() => setLoading(false), 900);
        }
    };

    const handleQuery = async (e) => {
        if (e) e.preventDefault();
        if (!query) return;
        setLoading(true);
        try {
            const resp = await getGlobalQuery(query);
            setResults(resp.data);
        } catch (err) {
            console.error("Query failed", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans selection:bg-blue-100">
            {/* Sidebar */}
            <aside className="w-80 bg-slate-900 p-8 flex flex-col shadow-2xl z-30 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

                <div className="flex items-center space-x-4 mb-16 px-2">
                    <div className="bg-blue-600 p-3 rounded-2xl shadow-2xl shadow-blue-500/40 relative group cursor-pointer">
                        <Monitor className="text-white group-hover:rotate-180 transition-transform duration-700" size={28} />
                    </div>
                    <div>
                        <span className="text-2xl font-black text-white tracking-tighter block leading-none">Intelligence.OS</span>
                        <span className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em] mt-1 block">Enterprise War-Room</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto no-scrollbar">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-6 px-3">Primary Architecture</p>
                    <nav className="space-y-2">
                        <SidebarItem icon={Globe} label="Executive Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
                        <SidebarItem icon={Users} label="Talent Division" active={activeTab === 'HR'} onClick={() => setActiveTab('HR')} />
                        <SidebarItem icon={Landmark} label="Financial Ledger" active={activeTab === 'Finance'} onClick={() => setActiveTab('Finance')} />
                        <SidebarItem icon={ShoppingCart} label="Revenue Stream" active={activeTab === 'Sales'} onClick={() => setActiveTab('Sales')} />
                        <SidebarItem icon={BarChart3} label="Campaign Node" active={activeTab === 'Marketing'} onClick={() => setActiveTab('Marketing')} />
                        <SidebarItem icon={Settings} label="Ops Controller" active={activeTab === 'Operations'} onClick={() => setActiveTab('Operations')} />
                    </nav>

                    <div className="mt-12 space-y-4 px-3">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Network Status</p>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-bold text-slate-400">Total Nodes</span>
                                <span className="text-[10px] font-black text-blue-400">42 Online</span>
                            </div>
                            <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                                <div className="bg-blue-500 h-full w-[88%]"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800">
                    <div className="flex items-center p-4 rounded-3xl bg-slate-800/40 border border-slate-700/50 group cursor-pointer">
                        <div className="relative">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black shadow-lg">JD</div>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-slate-900 rounded-full"></div>
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-black text-white">Super-Admin</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Root Access</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden relative">

                {/* Header Section */}
                <header className="bg-white/70 backdrop-blur-2xl px-12 py-8 flex items-center justify-between border-b border-slate-100 relative z-20">
                    <div className="flex items-center space-x-12">
                        <div>
                            <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-1">Global Context</h2>
                            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">
                                {activeTab === 'Overview' ? 'Consolidated Intelligence' : `${activeTab} Analysis`}
                            </h3>
                        </div>
                        <div className="h-10 w-[1px] bg-slate-100 hidden xl:block"></div>
                        <div className="hidden xl:flex items-center space-x-6">
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase">Throughput</p>
                                <p className="text-sm font-black text-slate-800">452 tx/s</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[10px] font-black text-slate-400 uppercase">Entropy</p>
                                <p className="text-sm font-black text-emerald-600">Optimal</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 max-w-xl mx-12">
                        <form onSubmit={handleQuery} className="relative group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={18} />
                            <input
                                type="text"
                                placeholder="Execute analytical query..."
                                className="w-full pl-16 pr-6 py-4 bg-slate-100 border-2 border-transparent rounded-[2rem] focus:bg-white focus:border-blue-500/20 focus:ring-8 focus:ring-blue-500/5 transition-all outline-none font-bold text-slate-700 placeholder-slate-400"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </form>
                    </div>

                    <div className="flex items-center space-x-8">
                        <div className="flex space-x-4">
                            <div className="p-3 bg-slate-100 text-slate-400 rounded-2xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-all">
                                <Database size={20} />
                            </div>
                            <div className="p-3 bg-slate-100 text-slate-400 rounded-2xl hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-all relative">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                            </div>
                        </div>
                        <div className={`px-5 py-2.5 rounded-2xl border ${results?.overall_risk_score > 0.5 ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'} font-black text-xs`}>
                            RISK_LEVEL: LOW
                        </div>
                    </div>
                </header>

                {/* Dashboard Scroll Context */}
                <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/50">
                    <div className="p-12 space-y-12 max-w-[2000px] mx-auto w-full">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-64">
                                <div className="relative mb-10">
                                    <div className="w-32 h-32 border-8 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                                    <Terminal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600 animate-pulse" size={40} />
                                </div>
                                <h4 className="text-3xl font-black text-slate-900 tracking-tighter">Establishing Neural Handshake...</h4>
                                <p className="text-slate-400 font-bold uppercase tracking-[0.2em] mt-4 text-xs">Accessing encrypted department nodes</p>
                            </div>
                        ) : activeTab === 'Overview' ? (
                            <HighDensityOverview results={results} />
                        ) : (
                            <DepartmentDetail name={activeTab} data={activeData} />
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

const HighDensityOverview = ({ results }) => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-12 duration-1000">

        {/* Row 1: The "Everything" Grid (10 KPIs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <ExecutiveCard title="Total Revenue" val="$14.2M" trend="+12.4%" color="blue" />
            <ExecutiveCard title="Human Capital" val="482" trend="+2%" color="indigo" />
            <ExecutiveCard title="Market Reach" val="2.8B" trend="+142%" color="pink" />
            <ExecutiveCard title="Ops Overload" val="12.4%" trend="-8%" color="orange" />
            <ExecutiveCard title="Fiscal Runway" val="18mo" trend="Stable" color="emerald" />

            <ExecutiveCard title="Anomaly Freq" val="0.04" trend="-14%" color="rose" />
            <ExecutiveCard title="Neural Confidence" val="92%" trend="+4%" color="sky" />
            <ExecutiveCard title="Pipeline Vel" val="14.2" trend="+1.1" color="violet" />
            <ExecutiveCard title="Customer Life" val="4.2y" trend="+0.4y" color="amber" />
            <ExecutiveCard title="System Entropy" val="Low" trend="Nominal" color="slate" />
        </div>

        {/* Row 2: Central War-Room Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            <div className="lg:col-span-8 card p-10 bg-white shadow-2xl shadow-slate-200/50 min-h-[600px] flex flex-col">
                <div className="flex justify-between items-center mb-10 border-b border-slate-50 pb-8">
                    <div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Unified Intelligence Stream</h3>
                        <p className="text-slate-400 font-medium">Consolidated multi-department historical and predictive drift</p>
                    </div>
                    <div className="flex space-x-12">
                        <div className="text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase">Growth Factor</p>
                            <p className="text-2xl font-black text-slate-900">+18%</p>
                        </div>
                        <div className="text-right border-l pl-12 border-slate-100">
                            <p className="text-[10px] font-black text-slate-400 uppercase">Neural Accuracy</p>
                            <p className="text-2xl font-black text-blue-600">99.4%</p>
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-full scale-105 transform origin-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={[
                            { n: 'P1', a: 4000, b: 2400, c: 2400 }, { n: 'P2', a: 3000, b: 1398, c: 2210 },
                            { n: 'P3', a: 2000, b: 9800, c: 2290 }, { n: 'P4', a: 2780, b: 3908, c: 2000 },
                            { n: 'P5', a: 1890, b: 4800, c: 2181 }, { n: 'P6', a: 2390, b: 3800, c: 2500 },
                            { n: 'P7', a: 3490, b: 4300, c: 2100 }, { n: 'P8', a: 4000, b: 2400, c: 2400 }
                        ]}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }} />
                            <Area type="monotone" dataKey="a" stroke="#3b82f6" strokeWidth={6} fill="url(#gradBlue)" fillOpacity={1} />
                            <Area type="monotone" dataKey="b" stroke="#ec4899" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
                            <Line type="monotone" dataKey="c" stroke="#10b981" strokeWidth={4} dot={{ r: 4 }} />
                            <defs>
                                <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="lg:col-span-4 space-y-12">
                <div className="card bg-slate-900 border-none text-white p-10 h-full flex flex-col relative overflow-hidden ring-8 ring-blue-500/5">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <Zap size={120} className="text-blue-500" />
                    </div>
                    <h3 className="text-xl font-black mb-8 italic flex items-center relative z-10"><Terminal className="mr-3" size={24} /> Neural Over-ride Log</h3>
                    <div className="flex-1 space-y-8 relative z-10 overflow-y-auto no-scrollbar">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="group cursor-pointer">
                                <div className="flex justify-between items-center mb-2">
                                    <div className="flex items-center space-x-2">
                                        <div className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? 'bg-blue-400 animate-pulse' : 'bg-rose-400'} `}></div>
                                        <span className="text-[10px] font-black uppercase text-slate-500">Agent {i * 10}</span>
                                    </div>
                                    <span className="text-[10px] font-bold text-slate-600">0.0{i}s ago</span>
                                </div>
                                <p className="text-sm font-medium text-slate-400 group-hover:text-white transition-colors leading-relaxed">
                                    Adaptive neural mapping identified a potential {i * 2}% efficiency gain in local cluster routing. Optimization engaged.
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-10 pt-10 border-t border-slate-800">
                        <button className="w-full py-4 bg-blue-600 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition-all">Connect to Node Control</button>
                    </div>
                </div>
            </div>
        </div>

        {/* Row 3: Strategic Grid (More Visual Variety) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

            <MiniViz title="Regional Dominance" icon={Globe} color="blue">
                <PieChart>
                    <Pie data={[{ n: 'NA', v: 40 }, { n: 'EU', v: 30 }, { n: 'AS', v: 30 }]} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="v" stroke="none">
                        <Cell fill="#3b82f6" /><Cell fill="#6366f1" /><Cell fill="#94a3b8" />
                    </Pie>
                    <Tooltip />
                </PieChart>
            </MiniViz>

            <MiniViz title="Anomaly Heatmap" icon={ShieldCheck} color="rose">
                <BarChart data={[{ a: 10, b: 20 }, { a: 20, b: 15 }, { a: 15, b: 25 }, { a: 30, b: 10 }]} margin={{ left: -30 }}>
                    <Bar dataKey="a" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="b" fill="#f1f5f9" radius={[4, 4, 0, 0]} />
                </BarChart>
            </MiniViz>

            <MiniViz title="Growth Matrix" icon={Activity} color="emerald">
                <LineChart data={[{ v: 10 }, { v: 15 }, { v: 12 }, { v: 24 }, { v: 18 }, { v: 30 }]}>
                    <Line type="step" dataKey="v" stroke="#10b981" strokeWidth={4} dot={false} />
                </LineChart>
            </MiniViz>

            <MiniViz title="Network Load" icon={Cpu} color="amber">
                <AreaChart data={[{ v: 40 }, { v: 30 }, { v: 60 }, { n: 45 }, { n: 70 }]}>
                    <Area type="monotone" dataKey="v" stroke="#f59e0b" fill="#fef3c7" />
                </AreaChart>
            </MiniViz>

        </div>
    </div>
);

const ExecutiveCard = ({ title, val, trend, color }) => (
    <div className="card p-8 group hover:bg-slate-50 transition-all border border-slate-100/50">
        <div className="flex justify-between items-start mb-6">
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</h4>
            <div className={`w-2 h-2 rounded-full bg-${color}-500 shadow-[0_0_12px_rgba(59,130,246,0.5)]`}></div>
        </div>
        <h3 className="text-3xl font-black text-slate-900 tracking-tighter mb-2 group-hover:text-blue-600 transition-colors">{val}</h3>
        <p className={`text-[10px] font-black ${trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} flex items-center`}>
            {trend.startsWith('+') ? <TrendingUp size={10} className="mr-1" /> : <TrendingUp size={10} className="mr-1 rotate-180" />}
            {trend} <span className="text-slate-300 ml-2 font-bold">— Nominal</span>
        </p>
    </div>
);

const MiniViz = ({ title, children, icon: Icon, color }) => (
    <div className="card h-[280px] flex flex-col p-8 hover:shadow-2xl hover:shadow-slate-200/50 transition-all group">
        <div className="flex items-center space-x-3 mb-8">
            <div className={`p-2 rounded-xl bg-${color}-50 text-${color}-600 group-hover:scale-110 transition-transform`}>
                <Icon size={16} />
            </div>
            <h3 className="text-[10px] font-black text-slate-800 uppercase tracking-widest italic">{title}</h3>
        </div>
        <div className="flex-1 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
                {children}
            </ResponsiveContainer>
        </div>
    </div>
);

export default App;
