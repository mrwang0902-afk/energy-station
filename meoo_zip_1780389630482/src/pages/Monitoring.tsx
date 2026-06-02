import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Droplets, Zap, Activity, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import type { EquipmentStatus } from '../types';

const mockEquipment: EquipmentStatus[] = [
  { id: '1', name: '冷水机组A', type: 'chiller', status: 'running', load: 78, runtime: 1245, lastMaintenance: '2024-01-15', health: 92 },
  { id: '2', name: '燃气锅炉A', type: 'boiler', status: 'running', load: 65, runtime: 2100, lastMaintenance: '2024-01-10', health: 88 },
  { id: '3', name: '循环泵组A', type: 'pump', status: 'running', load: 82, runtime: 3200, lastMaintenance: '2024-01-05', health: 90 },
];

const trendData = Array.from({ length: 12 }, (_, i) => ({
  time: `${i * 2}:00`,
  cooling: 1200 + Math.random() * 400,
  heating: 800 + Math.random() * 300,
}));

export default function Monitoring() {
  const [currentData, setCurrentData] = useState({
    supplyTemp: 7.2,
    returnTemp: 12.8,
    pressure: 0.45,
    flowRate: 1250,
    power: 485,
    efficiency: 4.2,
  });

  const refreshData = () => {
    setCurrentData({
      supplyTemp: 6.5 + Math.random() * 2,
      returnTemp: 12 + Math.random() * 2,
      pressure: 0.4 + Math.random() * 0.1,
      flowRate: 1200 + Math.random() * 100,
      power: 450 + Math.random() * 100,
      efficiency: 3.8 + Math.random() * 0.8,
    });
  };

  const metrics = [
    { label: '供水温度', value: `${currentData.supplyTemp.toFixed(1)}°C`, icon: Thermometer, color: 'text-blue-500' },
    { label: '回水温度', value: `${currentData.returnTemp.toFixed(1)}°C`, icon: Thermometer, color: 'text-orange-500' },
    { label: '系统压力', value: `${currentData.pressure.toFixed(2)}MPa`, icon: Droplets, color: 'text-cyan-500' },
    { label: '流量', value: `${currentData.flowRate.toFixed(0)}m³/h`, icon: Activity, color: 'text-indigo-500' },
    { label: '功率', value: `${currentData.power.toFixed(0)}kW`, icon: Zap, color: 'text-yellow-500' },
    { label: '能效比', value: `${currentData.efficiency.toFixed(1)}COP`, icon: Activity, color: 'text-emerald-500' },
  ];

  return (
    <div className="space-y-4 pb-20 md:pb-0">
      <div className="flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold">实时监控</h1>
        <button onClick={refreshData} className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm">
          <RefreshCw className="w-4 h-4" />
          <span className="hidden sm:inline">刷新</span>
        </button>
      </div>

      {/* Key Metrics - 2 columns on mobile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {metrics.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-slate-800 rounded-xl p-3 border border-slate-700"
          >
            <div className="flex items-center gap-2">
              <item.icon className={`w-5 h-5 ${item.color}`} />
              <div>
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className="text-sm font-bold text-white">{item.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Simplified System Flow - Mobile */}
      <motion.div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <h2 className="text-base font-semibold mb-3">系统流程</h2>
        <div className="flex flex-col gap-3">
          {['冷水机组', '循环泵组', '末端设备', '锅炉'].map((name, i) => (
            <div key={name} className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs ${
                i % 2 === 0 ? 'bg-blue-500' : 'bg-cyan-500'
              }`}>
                {name.slice(0, 2)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{name}</p>
                <p className="text-xs text-slate-400">运行正常</p>
              </div>
              {i < 3 && <div className="w-0.5 h-6 bg-slate-600 ml-5" />}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Trend Chart - Smaller height */}
      <motion.div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <h2 className="text-base font-semibold mb-3">24小时趋势</h2>
        <div className="h-48 md:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorCooling" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Area type="monotone" dataKey="cooling" stroke="#3b82f6" fill="url(#colorCooling)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Equipment Cards - Mobile friendly */}
      <motion.div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <h2 className="text-base font-semibold mb-3">设备状态</h2>
        <div className="space-y-3">
          {mockEquipment.map((eq) => (
            <div key={eq.id} className="bg-slate-700/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-white text-sm">{eq.name}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${
                  eq.status === 'running' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {eq.status === 'running' ? '运行中' : '待机'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-slate-400">负载</span>
                  <p className="text-white font-medium">{eq.load}%</p>
                </div>
                <div>
                  <span className="text-slate-400">健康度</span>
                  <p className="text-white font-medium">{eq.health}%</p>
                </div>
                <div>
                  <span className="text-slate-400">运行时长</span>
                  <p className="text-white font-medium">{eq.runtime}h</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
