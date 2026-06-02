import React, { useState } from 'react';
import { Bell, Database, Brain, Shield, Save } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    stationName: '能源站A区',
    stationId: 'ES-2024-001',
    tempThreshold: 28,
    pressureThreshold: 1.2,
    aiEnabled: true,
    aiSensitivity: 75,
    emailNotify: true,
    smsNotify: false,
    autoBackup: true,
    backupInterval: 'daily'
  });

  const handleSave = () => {
    alert('设置已保存');
  };

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`w-14 h-8 rounded-full transition-colors relative ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}
    >
      <div className={`w-6 h-6 bg-white rounded-full absolute top-1 transition-transform ${checked ? 'translate-x-7' : 'translate-x-1'}`} />
    </button>
  );

  return (
    <div className="pb-20 md:pb-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl font-bold">系统设置</h1>
      </div>

      <div className="space-y-4">
        {/* 基础设置 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <Shield className="w-5 h-5 text-blue-600" />
            <h2 className="text-base md:text-lg font-bold">基础设置</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">站点名称</label>
              <input
                type="text"
                value={settings.stationName}
                onChange={(e) => setSettings({ ...settings, stationName: e.target.value })}
                className="w-full px-4 py-3 text-base border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">站点编号</label>
              <input
                type="text"
                value={settings.stationId}
                onChange={(e) => setSettings({ ...settings, stationId: e.target.value })}
                className="w-full px-4 py-3 text-base border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 预警阈值 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <Bell className="w-5 h-5 text-orange-600" />
            <h2 className="text-base md:text-lg font-bold">预警阈值</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">温度阈值 (°C)</label>
              <input
                type="number"
                value={settings.tempThreshold}
                onChange={(e) => setSettings({ ...settings, tempThreshold: Number(e.target.value) })}
                className="w-full px-4 py-3 text-base border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">压力阈值 (MPa)</label>
              <input
                type="number"
                value={settings.pressureThreshold}
                onChange={(e) => setSettings({ ...settings, pressureThreshold: Number(e.target.value) })}
                className="w-full px-4 py-3 text-base border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* AI参数 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <Brain className="w-5 h-5 text-purple-600" />
            <h2 className="text-base md:text-lg font-bold">AI参数设置</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">启用AI分析</span>
              <Toggle 
                checked={settings.aiEnabled} 
                onChange={() => setSettings({ ...settings, aiEnabled: !settings.aiEnabled })} 
              />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">AI敏感度</label>
                <span className="text-sm font-bold text-blue-600">{settings.aiSensitivity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.aiSensitivity}
                onChange={(e) => setSettings({ ...settings, aiSensitivity: Number(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* 通知设置 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <Bell className="w-5 h-5 text-green-600" />
            <h2 className="text-base md:text-lg font-bold">通知方式</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">邮件通知</span>
              <Toggle 
                checked={settings.emailNotify} 
                onChange={() => setSettings({ ...settings, emailNotify: !settings.emailNotify })} 
              />
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">短信通知</span>
              <Toggle 
                checked={settings.smsNotify} 
                onChange={() => setSettings({ ...settings, smsNotify: !settings.smsNotify })} 
              />
            </div>
          </div>
        </div>

        {/* 数据备份 */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <Database className="w-5 h-5 text-indigo-600" />
            <h2 className="text-base md:text-lg font-bold">数据备份</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">自动备份</span>
              <Toggle 
                checked={settings.autoBackup} 
                onChange={() => setSettings({ ...settings, autoBackup: !settings.autoBackup })} 
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">备份周期</label>
              <select
                value={settings.backupInterval}
                onChange={(e) => setSettings({ ...settings, backupInterval: e.target.value })}
                className="w-full px-4 py-3 text-base border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500"
              >
                <option value="hourly">每小时</option>
                <option value="daily">每天</option>
                <option value="weekly">每周</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Save Button */}
      <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-72 md:right-6 z-30">
        <button
          onClick={handleSave}
          className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold text-base hover:bg-blue-700 active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          保存设置
        </button>
      </div>
    </div>
  );
}
