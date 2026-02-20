import React, { useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, ComposedChart, ScatterChart, Scatter, ZAxis, RadialBarChart, RadialBar, Funnel, FunnelChart, Label, LabelList
} from 'recharts';
import {
    AlertCircle, ArrowUpRight, ArrowDownRight, TrendingUp, Target, Activity, Zap, Users, Landmark, ShoppingCart,
    BarChart3, Settings, DollarSign, Briefcase, Award, Heart, CheckCircle, Clock, ShieldCheck, ZapOff,
    Globe, Brain, Layers, List, Table, Filter, Plus, Maximize2, Cpu, Hexagon, Search, MousePointer2, Zap as LucideZap
} from 'lucide-react';

const generateMockData = (name) => {
    return {
        accuracy: (95 + Math.random() * 4.9).toFixed(1),
        kpis: {
            HR: [
                { label: "Headcount", val: "1,240", trend: "+12", sub: "active" },
                { label: "Attrition", val: "4.2%", trend: "-0.8%", sub: "MoM" },
                { label: "Satisfaction", val: "4.8/5", trend: "+0.2", sub: "avg" },
                { label: "Training", val: "92%", trend: "+5%", sub: "comp" }
            ],
            Finance: [
                { label: "Revenue", val: "$4.2M", trend: "+14%", sub: "gross" },
                { label: "OpEx", val: "$1.8M", trend: "+2%", sub: "monthly" },
                { label: "EBITDA", val: "24.5%", trend: "+3.1%", sub: "margin" },
                { label: "Liquidity", val: "2.4x", trend: "stable", sub: "ratio" }
            ],
            Sales: [
                { label: "Pipeline", val: "$12.8M", trend: "+22%", sub: "weighted" },
                { label: "Closed", val: "$3.1M", trend: "+5%", sub: "QTD" },
                { label: "Velocity", val: "18 days", trend: "-2", sub: "avg deal" },
                { label: "Win Rate", val: "32%", trend: "+4%", sub: "conversion" }
            ],
            Marketing: [
                { label: "Reach", val: "2.8M", trend: "+45%", sub: "social" },
                { label: "CAC", val: "$12.40", trend: "-1.2", sub: "blended" },
                { label: "ROI", val: "4.8x", trend: "+0.6", sub: "spend" },
                { label: "Leads", val: "14.2k", trend: "+18%", sub: "SQL" }
            ],
            Operations: [
                { label: "Uptime", val: "99.99%", trend: "stable", sub: "sys" },
                { label: "Throughput", val: "452", trend: "+24", sub: "tx/s" },
                { label: "Latency", val: "14ms", trend: "-2", sub: "avg" },
                { label: "Quality", val: "98.2%", trend: "+0.5%", sub: "yield" }
            ]
        }[name] || [],
        trend: Array.from({ length: 12 }, (_, i) => ({
            name: `P${i + 1}`,
            val: 100 + Math.random() * 100,
            base: 90 + Math.random() * 30,
            sec: 50 + Math.random() * 50
        })),
        details: {
            HR: {
                radar: [
                    { subject: 'Culture', A: 120, B: 110 }, { subject: 'Growth', A: 98, B: 130 },
                    { subject: 'Retention', A: 86, B: 130 }, { subject: 'Salary', A: 99, B: 100 },
                    { subject: 'Skill', A: 85, B: 90 }, { subject: 'Speed', A: 65, B: 85 }
                ]
            },
            Finance: {
                ledger: [
                    { id: 'TX-102', ent: 'AWS Cloud', amt: '$14,200', stat: 'Verified' },
                    { id: 'TX-103', ent: 'Office Rent', amt: '$8,000', stat: 'Pending' },
                    { id: 'TX-104', ent: 'Payroll Q3', amt: '$142,500', stat: 'Verified' }
                ]
            },
            Sales: {
                funnel: [
                    { value: 100, name: 'Lead', fill: '#3b82f6' },
                    { value: 80, name: 'Qualify', fill: '#6366f1' },
                    { value: 50, name: 'Proposal', fill: '#8b5cf6' },
                    { value: 40, name: 'Negotiate', fill: '#ec4899' },
                    { value: 26, name: 'Closed', fill: '#10b981' }
                ]
            }
        }[name] || {}
    };
};

/* --- Specialized Components --- */

const AccuracyBadge = ({ val, color }) => (
    <div className={`px-4 py-2 rounded-2xl bg-${color}-50 border border-${color}-100 flex items-center space-x-3 shadow-sm`}>
        <div className="relative">
            <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div>
            <div className={`w-3 h-3 rounded-full bg-${color}-500 absolute inset-0 animate-ping opacity-20`}></div>
        </div>
        <div>
            <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Inference Accuracy</p>
            <p className={`text-sm font-black text-${color}-600 leading-none`}>{val}%</p>
        </div>
    </div>
);

const HRDashboard = ({ data }) => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
            <div className="card bg-white p-10 min-h-[500px] flex flex-col shadow-2xl shadow-slate-200/50">
                <h3 className="text-xl font-black mb-2 border-l-4 border-indigo-500 pl-4">Talent Growth vs Satisfaction</h3>
                <p className="text-xs text-slate-400 mb-8 ml-5 font-bold uppercase italic tracking-widest">Tracking headcount scaling relative to team happiness score</p>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data.trend}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip contentStyle={{ borderRadius: '20px', border: 'none' }} />
                            <Area type="monotone" dataKey="val" fill="#818cf8" fillOpacity={0.1} stroke="#6366f1" strokeWidth={4} />
                            <Bar dataKey="base" fill="#e0e7ff" barSize={10} radius={[5, 5, 0, 0]} />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card bg-white p-8">
                    <h3 className="text-sm font-black text-slate-900 uppercase mb-2">Internal Mobility Index</h3>
                    <p className="text-[10px] text-slate-400 font-bold mb-6 italic">Comparing department health vs company benchmarks</p>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.details.radar || []} layout="vertical" margin={{ left: 20 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="subject" type="category" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                                <Tooltip />
                                <Bar dataKey="A" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={12} />
                                <Bar dataKey="B" fill="#f1f5f9" radius={[0, 4, 4, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="card bg-slate-900 border-none text-white p-8 flex flex-col justify-center overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-10 opacity-10"><Users size={120} /></div>
                    <div className="relative z-10 text-center">
                        <h4 className="text-sm font-black uppercase text-indigo-400 mb-2">Team Sentiment Pulse</h4>
                        <h3 className="text-6xl font-black mb-4">4.8</h3>
                        <div className="flex justify-center space-x-1">
                            {[1, 2, 3, 4, 5].map(i => <Heart key={i} size={20} fill={i <= 4 ? "#ec4899" : "none"} className="text-pink-500" />)}
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase mt-4 tracking-tighter">Excellent Morale across all nodes</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="space-y-8">
            <div className="card bg-white p-8">
                <h3 className="text-sm font-black text-slate-800 mb-6 uppercase tracking-widest border-b pb-4">Real-time Stats</h3>
                <div className="space-y-8">
                    {data.kpis.map(k => (
                        <div key={k.label} className="group cursor-pointer">
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{k.label}</p>
                            <div className="flex items-baseline justify-between">
                                <span className="text-2xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{k.val}</span>
                                <span className={`text-[10px] font-bold ${k.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>{k.trend}</span>
                            </div>
                            <div className="w-full h-1 bg-slate-50 mt-3 rounded-full overflow-hidden">
                                <div className={`h-full bg-indigo-500 w-[60%] group-hover:w-[80%] transition-all duration-700`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const FinanceDashboard = ({ data }) => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1 space-y-8">
            <div className="card bg-emerald-600 text-white p-10 relative overflow-hidden ring-8 ring-emerald-500/10">
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                    <Landmark className="mb-6 opacity-60" size={32} />
                    <p className="text-xs font-black uppercase tracking-widest text-emerald-100 mb-2">Available Capital</p>
                    <h2 className="text-5xl font-black mb-6">$1.48M</h2>
                    <div className="h-1.5 w-full bg-emerald-700 rounded-full overflow-hidden">
                        <div className="h-full bg-white w-[72%]"></div>
                    </div>
                    <p className="text-[10px] font-bold text-emerald-100 mt-4">72% of Q3 Target Achieved</p>
                </div>
            </div>
            <div className="card bg-white p-0 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-50">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Capital Efficiency</h3>
                </div>
                <div className="p-0">
                    {data.kpis.map((k, i) => (
                        <div key={k.label} className={`p-8 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors`}>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{k.label}</p>
                                    <p className="text-xl font-black text-slate-800">{k.val}</p>
                                </div>
                                <div className={`p-2 rounded-lg bg-emerald-50 text-emerald-600`}><Activity size={16} /></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className="lg:col-span-3 space-y-12">
            <div className="card bg-white p-12 min-h-[400px] flex flex-col shadow-2xl shadow-slate-200/40">
                <h3 className="text-xl font-black mb-2 italic underline decoration-emerald-500 decoration-4 underline-offset-8">Liquidity vs Burn Analysis</h3>
                <p className="text-xs text-slate-400 mb-10 font-bold uppercase tracking-widest">Monthly cash flow relative to safety baseline</p>
                <div className="h-[400px] w-full scale-105">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.trend} barGap={12}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip cursor={{ fill: '#f8fafc' }} />
                            <Bar dataKey="val" fill="#10b981" radius={[5, 5, 0, 0]} label={{ position: 'top', fill: '#10b981', fontSize: 10, fontWeight: 900 }} />
                            <Bar dataKey="base" fill="#e2e8f0" radius={[5, 5, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="card bg-slate-50 border-none p-0 overflow-hidden">
                <div className="p-8 flex justify-between items-center">
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest italic">Audit Ledger</h3>
                    <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> LIVE FEED</div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white border-y border-slate-100 italic">
                            <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <th className="p-6">Transaction Entity</th><th className="p-6">Allocation</th><th className="p-6">Value</th><th className="p-6 text-right">Verification</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.details.ledger?.map((row, i) => (
                                <tr key={i} className="group hover:bg-white transition-all">
                                    <td className="p-6 font-black text-slate-800">{row.ent}</td>
                                    <td className="p-6 text-xs font-bold text-slate-400 italic">Operational Outflow</td>
                                    <td className="p-6 text-sm font-black text-emerald-600 font-mono tracking-tighter">{row.amt}</td>
                                    <td className="p-6 text-right">
                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-lg shadow-sm border border-emerald-100">{row.stat}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);

const SalesDashboard = ({ data }) => (
    <div className="space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {data.kpis.map(k => (
                <div key={k.label} className="card bg-white p-8 group hover:bg-blue-600 transition-all duration-500 border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2 group-hover:text-blue-100">{k.label}</p>
                    <h4 className="text-4xl font-black text-slate-900 group-hover:text-white mb-2">{k.val}</h4>
                    <span className={`text-[10px] font-black ${k.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} group-hover:text-white uppercase`}>{k.trend} growth</span>
                </div>
            ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 card bg-white p-10 min-h-[500px]">
                <h3 className="text-xl font-black mb-2 flex items-center italic tracking-tighter"><Target className="text-blue-600 mr-4" /> Deal Pipeline Distribution</h3>
                <p className="text-xs text-slate-400 mb-10 font-bold uppercase tracking-[0.2em] ml-10">Volume of deals at each lifecycle stage</p>
                <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.details.funnel} layout="vertical" margin={{ left: 50 }}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 900 }} axisLine={false} tickLine={false} />
                            <Tooltip />
                            <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={40}>
                                {data.details.funnel.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                                <LabelList dataKey="value" position="right" fill="#64748b" style={{ fontSize: 12, fontWeight: 900 }} />
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="lg:col-span-5 space-y-8">
                <div className="card bg-slate-900 border-none text-white p-10 h-full flex flex-col justify-between overflow-hidden relative group">
                    <div className="absolute top-0 right-0 p-10 opacity-20 rotate-12 scale-150 group-hover:rotate-45 transition-transform duration-1000"><Landmark size={150} /></div>
                    <div className="relative z-10">
                        <h4 className="text-sm font-black uppercase text-blue-400 mb-2 tracking-[0.3em]">Quota Achievement</h4>
                        <p className="text-[10px] text-slate-500 font-bold uppercase mb-8">Quarter-to-date performance vs limit</p>
                        <div className="h-[250px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadialBarChart innerRadius="20%" outerRadius="90%" barSize={20} data={[{ name: 'Achieved', value: 78, fill: '#3b82f6' }]}>
                                    <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={10} />
                                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-white text-5xl font-black italic">78%</text>
                                </RadialBarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <button className="w-full py-4 bg-blue-600 rounded-2xl text-xs font-black uppercase tracking-widest relative z-10 hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20 mt-4">View Sales Agents</button>
                </div>
            </div>
        </div>
    </div>
);

const MarketingDashboard = ({ data }) => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="card bg-white p-12 min-h-[500px] flex flex-col shadow-2xl shadow-slate-200/50">
                <div className="flex justify-between items-center mb-12">
                    <div>
                        <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Campaign ROI & Social Spread</h3>
                        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">Organic reach vs Paid conversion impact</p>
                    </div>
                    <div className="flex space-x-2"><div className="w-2 h-2 rounded-full bg-pink-500"></div><div className="w-2 h-2 rounded-full bg-rose-200"></div></div>
                </div>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data.trend}>
                            <defs>
                                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                                    <feGaussianBlur stdDeviation="3" result="blur" />
                                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                                </filter>
                                <linearGradient id="markGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip contentStyle={{ borderRadius: '24px', border: 'none' }} />
                            <Area type="monotone" dataKey="val" filter="url(#glow)" stroke="#ec4899" strokeWidth={6} fill="url(#markGrad)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {['Google Ads', 'Meta LeadGen', 'Twitter X'].map((n, i) => (
                    <div key={n} className="card bg-white p-6 border-t-4 border-pink-500 hover:shadow-xl transition-shadow">
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-4">{n}</p>
                        <h4 className="text-2xl font-black text-slate-800">$12,400</h4>
                        <div className="mt-4 h-1.5 w-full bg-pink-50 rounded-full overflow-hidden">
                            <div className="h-full bg-pink-500 w-[65%]" style={{ width: `${70 - i * 15}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <div className="space-y-8">
            <div className="card bg-pink-600 text-white p-10 h-[300px] flex flex-col justify-between overflow-hidden relative shadow-2xl shadow-pink-200">
                <div className="absolute top-0 right-0 p-8 opacity-20 animate-pulse"><Zap size={100} fill="white" /></div>
                <div className="relative z-10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-pink-100 mb-2">Omnichannel Index</p>
                    <h2 className="text-6xl font-black">9.2</h2>
                </div>
                <p className="relative z-10 text-xs font-bold leading-tight text-pink-100 italic">"Global reach is 14% higher than projected in APAC regions."</p>
            </div>
            <div className="card bg-white p-8">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 border-b pb-4">Efficiency Streams</h3>
                <div className="space-y-6">
                    {data.kpis.map(k => (
                        <div key={k.label} className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl group cursor-pointer hover:bg-pink-50 transition-colors">
                            <div><p className="text-[10px] font-black text-slate-400 uppercase">{k.label}</p><p className="text-lg font-black text-slate-800">{k.val}</p></div>
                            <div className="text-xs font-bold text-emerald-500">{k.trend}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);

const OperationsDashboard = ({ data }) => (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-8">
            <div className="card bg-slate-900 border-none text-white p-0 overflow-hidden shadow-2xl shadow-slate-400/20 group">
                <div className="p-8 border-b border-slate-800 bg-slate-800/50 flex justify-between items-center group-hover:bg-slate-800 transition-colors">
                    <div className="flex items-center space-x-3"><Cpu className="text-orange-500 animate-pulse" size={24} /><h3 className="text-sm font-black uppercase tracking-widest">Sys Command</h3></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-glow"></div>
                </div>
                <div className="p-10 text-center">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Uptime Index</h4>
                    <h2 className="text-7xl font-black text-white mb-8">99.9</h2>
                    <div className="space-y-4">
                        {['Node A', 'Node B', 'DB Cluster'].map(n => (
                            <div key={n} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                                <span className="text-[10px] font-bold text-slate-400 uppercase">{n}</span>
                                <span className="text-[10px] font-black text-emerald-400">ACTIVE</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
        <div className="lg:col-span-3 space-y-8">
            <div className="card bg-white p-12 min-h-[500px] flex flex-col shadow-2xl shadow-slate-200/40">
                <h3 className="text-xl font-black mb-2 flex items-center"><Activity className="text-orange-500 mr-4" /> Real-time System Throughput</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-8 ml-10">Transactional volume per second across distributed nodes</p>
                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data.trend}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.1)' }} />
                            <Area type="stepBefore" dataKey="val" stroke="#f36000" strokeWidth={5} fill="#fff7ed" fillOpacity={1} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {data.kpis.map(k => (
                    <div key={k.label} className="card bg-orange-50/50 border-orange-100 p-8 relative overflow-hidden group hover:bg-white transition-all shadow-sm">
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Settings size={40} /></div>
                        <p className="text-[10px] font-black text-slate-400 uppercase mb-2 leading-none">{k.label}</p>
                        <h4 className="text-3xl font-black text-slate-800 leading-none">{k.val}</h4>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const DepartmentDetail = ({ name, data }) => {
    const themeColor = {
        'HR': 'indigo',
        'Finance': 'emerald',
        'Sales': 'blue',
        'Marketing': 'pink',
        'Operations': 'orange'
    }[name] || 'slate';

    const hdd = useMemo(() => generateMockData(name), [name]);

    const renderContent = () => {
        switch (name) {
            case 'HR': return <HRDashboard data={hdd} />;
            case 'Finance': return <FinanceDashboard data={hdd} />;
            case 'Sales': return <SalesDashboard data={hdd} />;
            case 'Marketing': return <MarketingDashboard data={hdd} />;
            case 'Operations': return <OperationsDashboard data={hdd} />;
            default: return <OperationsDashboard data={hdd} />;
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 ease-out pb-24 space-y-12">
            {/* Unique Header Section */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 border-b-2 border-slate-100 pb-12">
                <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                        <div className={`w-12 h-1.5 bg-${themeColor}-600 rounded-full`}></div>
                        <span className={`text-[10px] font-black text-${themeColor}-600 uppercase tracking-[0.4em]`}>Structural Analytics Node</span>
                    </div>
                    <h1 className="text-8xl font-black text-slate-900 tracking-tighter leading-[0.8]">
                        {name}.<span className={`text-${themeColor}-600`}>OS</span>
                    </h1>
                    <p className="text-slate-400 mt-8 max-w-2xl text-2xl font-medium leading-relaxed italic">
                        Processing cross-functional <span className="text-slate-900 font-black">domain streams</span> for the {name} architecture.
                    </p>
                </div>
                <div className="flex flex-col items-end space-y-4">
                    <AccuracyBadge val={hdd.accuracy} color={themeColor} />
                    <div className="flex space-x-3">
                        <div className="p-3 bg-slate-900 text-white rounded-2xl cursor-pointer hover:bg-slate-800 transition-all"><Search size={18} /></div>
                        <div className="p-3 bg-white border border-slate-200 text-slate-400 rounded-2xl cursor-pointer hover:bg-slate-50 transition-all"><MousePointer2 size={18} /></div>
                    </div>
                </div>
            </div>

            {/* render specific layout */}
            {renderContent()}
        </div>
    );
};

export default DepartmentDetail;
