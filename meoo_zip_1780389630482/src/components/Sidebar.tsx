import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { path: '/', label: '总览看板', icon: 'fa-chart-line' },
  { path: '/monitoring', label: '实时监控', icon: 'fa-desktop' },
  { path: '/ai-analysis', label: 'AI智能分析', icon: 'fa-brain' },
  { path: '/alerts', label: '预警中心', icon: 'fa-bell' },
  { path: '/energy-report', label: '能耗报告', icon: 'fa-file-alt' },
  { path: '/equipment', label: '设备管理', icon: 'fa-cogs' },
  { path: '/settings', label: '系统设置', icon: 'fa-cog' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <i className="fas fa-bolt text-cyan-400 text-2xl"></i>
          <div>
            <h1 className="font-bold text-lg">能源智控</h1>
            <p className="text-xs text-slate-400">AI运营维护系统</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/30'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-5`}></i>
              <span className="font-medium">{item.label}</span>
              {item.path === '/alerts' && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  3
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs text-slate-400">系统状态</span>
          </div>
          <p className="text-sm font-medium text-green-400">运行正常</p>
          <p className="text-xs text-slate-500 mt-1">在线 24h</p>
        </div>
      </div>
    </aside>
  );
}
