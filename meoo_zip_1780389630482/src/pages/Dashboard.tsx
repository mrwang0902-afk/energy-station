import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Zap, TrendingUp, AlertTriangle, DollarSign, Leaf, Activity } from 'lucide-react';
import type { DashboardStats, EquipmentStatus, AIInsight } from '../types';

const mockStats: DashboardStats = {
  currentLoad: 2850,
  todayConsumption: 12450,
  efficiency: 92.5,
  activeAlerts: 3,
  costToday: 1867,
  co2Saved: 456
};

const loadData = [
  { time: '00:00', cooling: 1200, heating: 800 },
  { time: '04:00', cooling: 800, heating: 1200 },
  { time: '08:00', cooling: 2000, heating: 600 },
  { time: '12:00', cooling: 2800, heating: 400 },
  { time: '16:00', cooling: 2600, heating: 500 },
  { time: '20:00', cooling: 1800, heating: 900 },
  { time: '23:59', cooling: 1400, heating: 1100 }
];

const equipmentStatus: EquipmentStatus[] = [
  { id: '1', name: '冷水机组A', type: 'chiller', status: 'running', load: 85, runtime: 1240, lastMaintenance: '2024-01-15', health: 95 },
  { id: '2', name: '锅炉B', type: 'boiler', status: 'standby', load: 0, runtime: 890, lastMaintenance: '2024-01-20', health: 88 },
  { id: '3', name: '循环泵C', type: 'pump', status: 'running', load: 72, runtime: 1560, lastMaintenance: '2024-01-10', health: 92 }
];

const aiInsights: AIInsight[] = [
  { id: '1', type: 'optimization', title: '负荷优化建议', content: '建议在14:00-16:00降低冷水机组负荷15%', confidence: 0.92, potentialSaving: 320, timestamp: '2024-01-25 10:30' },
  { id: '2', type: 'prediction', title: '设备维护预警', content: '冷水机组A压缩机即将达到维护周期', confidence: 0.88, potentialSaving: 0, timestamp: '2024-01-25 09:15' }
];

const StatCard = ({ icon: Icon, label, value, unit, color }: { icon: any, label: string, value: number, unit: string, color: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-slate-800/50 rounded-xl p-3 md:p-4 border border-slate-700/50"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs md:text-sm text-slate-400">{label}</p>
        <p className="text-lg md:text-xl font-bold text-slate-100 mt-0.5">
          {value.toLocaleString()}<span className="text-xs md:text-sm font-normal text-slate-500 ml-1">{unit}</span>
        </p>
      </div>
      <div className={`p-2 rounded-lg ${color}`}>
        <Icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
      </div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="space-y-4 md:space-y-6 pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <h1 className="text-lg md:text-2xl font-bold text-slate-100">能源站总览</h1>
        <span className="text-xs md:text-sm text-slate-400">{new Date().toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
      </div>

      {/* Stats Grid - 2 columns on mobile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        <StatCard icon={Activity} label="当前负荷" value={mockStats.currentLoad} unit="kW" color="bg-blue-500" />
        <StatCard icon={Zap} label="今日能耗" value={mockStats.todayConsumption} unit="kWh" color="bg-yellow-500" />
        <StatCard icon={TrendingUp} label="系统效率" value={mockStats.efficiency} unit="%" color="bg-green-500" />
        <StatCard icon={AlertTriangle} label="活跃预警" value={mockStats.activeAlerts} unit="条" color="bg-red-500" />
        <StatCard icon={DollarSign} label="今日成本" value={mockStats.costToday} unit="元" color="bg-purple-500" />
        <StatCard icon={Leaf} label="碳减排" value={mockStats.co2Saved} unit="kg" color="bg-emerald-500" />
      </div>

      {/* Charts & Equipment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
        >
          <h3 className="text-sm md:text-base font-semibold text-slate-100 mb-3">实时负荷曲线</h3>
          <div className="h-48 md:h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={loadData}>
                <defs>
                  <linearGradient id="cooling" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="heating" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tick={{ fill: '#64748b' }} />
                <YAxis stroke="#64748b" fontSize={10} tick={{ fill: '#64748b' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="cooling" stroke="#3b82f6" fillOpacity={1} fill="url(#cooling)" name="供冷" />
                <Area type="monotone" dataKey="heating" stroke="#f59e0b" fillOpacity={1} fill="url(#heating)" name="供热" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
        >
          <h3 className="text-sm md:text-base font-semibold text-slate-100 mb-3">设备运行状态</h3>
          <div className="space-y-2">
            {equipmentStatus.map((eq) => (
              <div key={eq.id} className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${eq.status === 'running' ? 'bg-green-500' : eq.status === 'standby' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                  <span className="text-sm font-medium text-slate-200">{eq.name}</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-slate-400">{eq.load}%</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${eq.status === 'running' ? 'bg-green-500/20 text-green-400' : 'bg-slate-600/50 text-slate-400'}`}>
                    {eq.status === 'running' ? '运行' : eq.status === 'standby' ? '待机' : '故障'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Insights - Single column on mobile */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 rounded-xl p-4 border border-cyan-500/30"
      >
        <h3 className="text-sm md:text-base font-semibold text-cyan-400 mb-3 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          AI智能建议
        </h3>
        <div className="space-y-3">
          {aiInsights.map((insight) => (
            <div key={insight.id} className="bg-slate-800/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-slate-200">{insight.title}</span>
                <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded">{Math.round(insight.confidence * 100)}%置信</span>
              </div>
              <p className="text-xs text-slate-400">{insight.content}</p>
              {insight.potentialSaving > 0 && (
                <p className="text-xs text-green-400 mt-1">预计节省: {insight.potentialSaving}元/天</p>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
