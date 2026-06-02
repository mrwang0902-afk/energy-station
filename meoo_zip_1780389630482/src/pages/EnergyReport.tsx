import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Calendar, TrendingDown, TrendingUp, DollarSign, Zap, Leaf, ChevronDown } from 'lucide-react';

const periodData = [
  { name: '1月', current: 4200, lastYear: 4800 },
  { name: '2月', current: 3800, lastYear: 4200 },
  { name: '3月', current: 3500, lastYear: 3900 },
  { name: '4月', current: 3200, lastYear: 3600 },
  { name: '5月', current: 4500, lastYear: 5100 },
  { name: '6月', current: 5800, lastYear: 6500 },
];

const pieData = [
  { name: '制冷', value: 45, color: '#3b82f6' },
  { name: '供热', value: 30, color: '#f59e0b' },
  { name: '水泵', value: 15, color: '#10b981' },
  { name: '辅助', value: 10, color: '#8b5cf6' },
];

const costData = [
  { item: '电费', amount: 28500, percent: 78 },
  { item: '水费', amount: 4200, percent: 12 },
  { item: '维护费', amount: 2800, percent: 7 },
  { item: '其他', amount: 1200, percent: 3 },
];

const suggestions = [
  { title: '优化制冷机组运行策略', desc: '预计可节省能耗 8%，月节约成本约 ¥2,400', color: 'green' },
  { title: '调整水泵变频参数', desc: '预计可节省能耗 5%，月节约成本约 ¥1,500', color: 'blue' },
  { title: '夜间低谷电价利用', desc: '预计可节省电费 6%，月节约成本约 ¥1,800', color: 'amber' },
];

export default function EnergyReport() {
  const [period, setPeriod] = useState('month');
  const [showPeriodMenu, setShowPeriodMenu] = useState(false);

  const periodOptions = [
    { value: 'day', label: '日' },
    { value: 'week', label: '周' },
    { value: 'month', label: '月' },
    { value: 'year', label: '年' },
  ];

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">能耗报告</h1>
        <div className="relative">
          <button
            onClick={() => setShowPeriodMenu(!showPeriodMenu)}
            className="flex items-center gap-2 px-3 py-2 bg-slate-800 rounded-lg text-sm"
          >
            {periodOptions.find(p => p.value === period)?.label}
            <ChevronDown className="w-4 h-4" />
          </button>
          {showPeriodMenu && (
            <div className="absolute right-0 top-full mt-1 bg-slate-800 rounded-lg shadow-lg z-10 min-w-[80px]">
              {periodOptions.map((p) => (
                <button
                  key={p.value}
                  onClick={() => { setPeriod(p.value); setShowPeriodMenu(false); }}
                  className={`w-full px-3 py-2 text-sm text-left hover:bg-slate-700 ${period === p.value ? 'text-cyan-400' : ''}`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overview Cards - 2 columns on mobile */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-slate-400">总能耗</span>
          </div>
          <div className="text-lg font-bold">36.7k</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <TrendingDown className="w-3 h-3" /> -12.5%
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-slate-400">总成本</span>
          </div>
          <div className="text-lg font-bold">¥36.7k</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <TrendingDown className="w-3 h-3" /> -8.2%
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Leaf className="w-4 h-4 text-green-500" />
            <span className="text-xs text-slate-400">碳减排</span>
          </div>
          <div className="text-lg font-bold">8.5t</div>
          <div className="text-xs text-green-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +15.3%
          </div>
        </div>
        <div className="bg-slate-800 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-slate-400">周期</span>
          </div>
          <div className="text-lg font-bold">6月</div>
          <div className="text-xs text-slate-500">1-30日</div>
        </div>
      </div>

      {/* Charts - Stacked on mobile */}
      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold mb-3">能耗趋势</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={periodData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Bar dataKey="current" name="本期" fill="#3b82f6" radius={[2, 2, 0, 0]} />
              <Bar dataKey="lastYear" name="同期" fill="#64748b" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold mb-3">能耗占比</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {pieData.map((item) => (
            <div key={item.name} className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-slate-400">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Cards - Instead of table */}
      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold mb-3">成本分析</h3>
        <div className="space-y-3">
          {costData.map((row) => (
            <div key={row.item} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-xs font-bold">
                  {row.item[0]}
                </div>
                <span className="text-sm">{row.item}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium">¥{row.amount.toLocaleString()}</span>
                <span className="text-xs text-slate-400 ml-2">{row.percent}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions - Single column cards */}
      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold mb-3">AI节能建议</h3>
        <div className="space-y-3">
          {suggestions.map((s, i) => (
            <div key={i} className={`p-3 bg-${s.color}-500/10 rounded-lg border border-${s.color}-500/20`}>
              <div className="flex items-start gap-2">
                <div className={`w-5 h-5 bg-${s.color}-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm font-medium">{s.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
