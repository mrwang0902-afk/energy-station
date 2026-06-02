import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Filter, Settings, Clock, AlertTriangle, CheckCircle, Wrench, X, Calendar, TrendingUp
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { EquipmentStatus } from '../types';

const mockEquipment: EquipmentStatus[] = [
  { id: '1', name: '冷水机组A', type: 'chiller', status: 'running', load: 78, runtime: 2456, lastMaintenance: '2024-05-15', health: 92 },
  { id: '2', name: '冷水机组B', type: 'chiller', status: 'standby', load: 0, runtime: 1890, lastMaintenance: '2024-04-20', health: 88 },
  { id: '3', name: '燃气锅炉A', type: 'boiler', status: 'running', load: 65, runtime: 3200, lastMaintenance: '2024-03-10', health: 85 },
  { id: '4', name: '循环泵组A', type: 'pump', status: 'running', load: 82, runtime: 4100, lastMaintenance: '2024-02-28', health: 78 },
  { id: '5', name: '循环泵组B', type: 'pump', status: 'maintenance', load: 0, runtime: 3800, lastMaintenance: '2024-06-01', health: 70 },
  { id: '6', name: '电动阀门A', type: 'valve', status: 'running', load: 45, runtime: 5600, lastMaintenance: '2024-01-15', health: 95 },
];

const runtimeData = [
  { name: '冷机A', hours: 2456 },
  { name: '冷机B', hours: 1890 },
  { name: '锅炉', hours: 3200 },
  { name: '泵A', hours: 4100 },
  { name: '泵B', hours: 3800 },
];

const maintenanceEvents = [
  { date: '06-05', title: '冷水机组A保养', type: 'planned' },
  { date: '06-10', title: '循环泵组B检修', type: 'planned' },
  { date: '06-15', title: '传感器校准', type: 'planned' },
];

export default function Equipment() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentStatus | null>(null);

  const filteredEquipment = useMemo(() => {
    return mockEquipment.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || item.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [searchQuery, filterType]);

  const stats = {
    total: mockEquipment.length,
    running: mockEquipment.filter(e => e.status === 'running').length,
    maintenance: mockEquipment.filter(e => e.status === 'maintenance').length,
    fault: mockEquipment.filter(e => e.status === 'fault').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-emerald-500';
      case 'standby': return 'bg-amber-500';
      case 'maintenance': return 'bg-yellow-500';
      case 'fault': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'running': return '运行';
      case 'standby': return '待机';
      case 'maintenance': return '维护';
      case 'fault': return '故障';
      default: return status;
    }
  };

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6 pb-20 md:pb-6">
      {/* 统计卡片 - 移动端2列 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {[
          { label: '设备总数', value: stats.total, icon: Settings, color: 'blue' },
          { label: '运行中', value: stats.running, icon: CheckCircle, color: 'green' },
          { label: '维护中', value: stats.maintenance, icon: Wrench, color: 'yellow' },
          { label: '故障', value: stats.fault, icon: AlertTriangle, color: 'red' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-3 md:p-4 shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
              <div className={`p-2 md:p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30`}>
                <stat.icon className={`w-4 h-4 md:w-5 md:h-5 text-${stat.color}-600 dark:text-${stat.color}-400`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 搜索和筛选 - 移动端垂直堆叠 */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="搜索设备..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-64 pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm"
        >
          <option value="all">全部类型</option>
          <option value="chiller">冷水机组</option>
          <option value="boiler">锅炉</option>
          <option value="pump">泵组</option>
        </select>
      </div>

      {/* 设备列表 - 移动端卡片式2列 */}
      <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
        {filteredEquipment.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedEquipment(item)}
            className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-2 h-2 rounded-full ${getStatusColor(item.status)}`} />
              <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{item.name}</span>
            </div>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                item.status === 'running' ? 'bg-emerald-100 text-emerald-700' :
                item.status === 'standby' ? 'bg-amber-100 text-amber-700' :
                item.status === 'maintenance' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {getStatusText(item.status)}
              </span>
              <span className="text-xs text-gray-500">{item.load}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
              <div className="h-full bg-blue-500 rounded-full" style={{ width: `${item.load}%` }} />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>健康 {item.health}%</span>
              <span>{item.runtime}h</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 运行时长统计 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-600" />
          运行时长统计
        </h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={runtimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Bar dataKey="hours" fill="#3b82f6" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 维护计划 - 紧凑列表 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-blue-600" />
          维护计划
        </h3>
        <div className="space-y-2">
          {maintenanceEvents.map((event, index) => (
            <div key={index} className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-900/50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-xs font-bold text-blue-600">
                {event.date}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{event.title}</p>
              </div>
              <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 rounded-full">计划中</span>
            </div>
          ))}
        </div>
      </div>

      {/* 全屏模态弹窗 */}
      <AnimatePresence>
        {selectedEquipment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-end md:items-center justify-center z-50"
            onClick={() => setSelectedEquipment(null)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-gray-800 w-full md:w-96 md:rounded-2xl rounded-t-2xl p-4 max-h-[80vh] md:max-h-none overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">{selectedEquipment.name}</h3>
                <button onClick={() => setSelectedEquipment(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">状态</p>
                  <p className="font-medium">{getStatusText(selectedEquipment.status)}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">负载</p>
                  <p className="font-medium">{selectedEquipment.load}%</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">健康度</p>
                  <p className="font-medium">{selectedEquipment.health}%</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">运行时长</p>
                  <p className="font-medium">{selectedEquipment.runtime}h</p>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium">查看详情</button>
                <button className="flex-1 py-2.5 border border-gray-200 rounded-lg text-sm">维护记录</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
