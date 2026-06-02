import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Filter, Bell, TrendingUp, Brain, MoreVertical, Check } from 'lucide-react';
import type { AlertItem } from '../types';

const mockAlerts: AlertItem[] = [
  { id: '1', level: 'critical', title: '冷水机组C1高压报警', description: '冷凝压力超过安全阈值', timestamp: '14:30', category: 'equipment', status: 'unread', aiSuggestion: '检查冷却水流量和冷凝器' },
  { id: '2', level: 'warning', title: '能效比下降15%', description: '系统能效低于历史同期', timestamp: '13:20', category: 'efficiency', status: 'unread', aiSuggestion: '优化冷冻水温度设定' },
  { id: '3', level: 'info', title: '定期维护提醒', description: '锅炉B1需季度保养', timestamp: '10:00', category: 'equipment', status: 'read' },
  { id: '4', level: 'warning', title: '供回水温差异常', description: '温差偏离设计值2℃', timestamp: '09:45', category: 'energy', status: 'unread', aiSuggestion: '检查末端阀门开度' },
];

export default function Alerts() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [alerts, setAlerts] = useState(mockAlerts);
  const [showFilter, setShowFilter] = useState(false);

  const filteredAlerts = filter === 'all' ? alerts : alerts.filter(a => a.level === filter);
  const stats = {
    critical: alerts.filter(a => a.level === 'critical' && a.status !== 'resolved').length,
    warning: alerts.filter(a => a.level === 'warning' && a.status !== 'resolved').length,
    info: alerts.filter(a => a.level === 'info' && a.status !== 'resolved').length,
  };

  const handleResolve = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
  };

  const handleRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'read' } : a));
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-amber-500';
      case 'info': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const filterOptions = [
    { key: 'all', label: '全部' },
    { key: 'critical', label: '紧急' },
    { key: 'warning', label: '警告' },
    { key: 'info', label: '提示' },
  ];

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">预警中心</h1>
        <div className="relative">
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 rounded-lg text-sm"
          >
            <Filter className="w-4 h-4" />
            {filterOptions.find(f => f.key === filter)?.label}
          </button>
          {showFilter && (
            <div className="absolute right-0 top-full mt-1 bg-slate-800 rounded-lg shadow-xl z-20 min-w-[100px]">
              {filterOptions.map(f => (
                <button
                  key={f.key}
                  onClick={() => { setFilter(f.key as any); setShowFilter(false); }}
                  className={`w-full px-3 py-2 text-sm text-left hover:bg-slate-700 ${filter === f.key ? 'text-cyan-400' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats Cards - 3 columns compact */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-red-500" />
            <span className="text-xs text-slate-400">紧急</span>
          </div>
          <p className="text-xl font-bold text-red-500">{stats.critical}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Bell className="w-4 h-4 text-amber-500" />
            <span className="text-xs text-slate-400">警告</span>
          </div>
          <p className="text-xl font-bold text-amber-500">{stats.warning}</p>
        </div>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-slate-400">提示</span>
          </div>
          <p className="text-xl font-bold text-blue-500">{stats.info}</p>
        </div>
      </div>

      {/* Alert Cards - Vertical layout */}
      <div className="space-y-3">
        {filteredAlerts.map(alert => (
          <div key={alert.id} className={`bg-slate-800/50 rounded-xl p-4 border border-slate-700 ${alert.status === 'unread' ? 'border-l-2 border-l-cyan-400' : ''}`}>
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${getLevelColor(alert.level)}`} />
                <span className={`text-xs px-2 py-0.5 rounded ${
                  alert.level === 'critical' ? 'bg-red-500/20 text-red-400' :
                  alert.level === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {alert.level === 'critical' ? '紧急' : alert.level === 'warning' ? '警告' : '提示'}
                </span>
                {alert.status === 'unread' && <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">新</span>}
              </div>
              <span className="text-xs text-slate-500">{alert.timestamp}</span>
            </div>
            
            <h3 className="font-medium text-slate-200 mb-1">{alert.title}</h3>
            <p className="text-sm text-slate-400 mb-3">{alert.description}</p>
            
            {alert.aiSuggestion && (
              <div className="flex items-start gap-2 bg-purple-500/10 p-2 rounded-lg mb-3">
                <Brain className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-purple-300">{alert.aiSuggestion}</p>
              </div>
            )}
            
            <div className="flex gap-2">
              {alert.status !== 'resolved' && (
                <button 
                  onClick={() => handleResolve(alert.id)}
                  className="flex-1 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  解决
                </button>
              )}
              {alert.status === 'unread' && (
                <button 
                  onClick={() => handleRead(alert.id)}
                  className="px-3 py-2 bg-slate-700 text-slate-300 rounded-lg"
                >
                  <CheckCircle className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Trend Chart - Smaller height */}
      <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
        <h2 className="text-sm font-medium mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          近7天趋势
        </h2>
        <div className="h-20 flex items-end gap-1">
          {[12, 8, 15, 10, 6, 9, 11].map((v, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-t" style={{ height: `${v * 4}px` }} />
              <span className="text-xs text-slate-500">{['一', '二', '三', '四', '五', '六', '日'][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
