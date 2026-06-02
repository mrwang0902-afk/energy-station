import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, TrendingUp, AlertTriangle, DollarSign, Lightbulb, Brain } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import type { AIInsight } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const mockInsights: AIInsight[] = [
  { id: '1', type: 'optimization', title: '冷机运行优化', content: '3#冷机负载率偏低，建议并联运行', confidence: 92, potentialSaving: 2800, timestamp: '2024-01-15' },
  { id: '2', type: 'prediction', title: '明日负荷预测', content: '14:00-16:00将出现峰值', confidence: 88, potentialSaving: 1500, timestamp: '2024-01-15' },
  { id: '3', type: 'anomaly', title: '能耗异常检测', content: 'B区能耗较上周上升23%', confidence: 95, potentialSaving: 3200, timestamp: '2024-01-15' }
];

const predictionData = [
  { time: '00:00', actual: 450, predicted: 460 },
  { time: '06:00', actual: 380, predicted: 390 },
  { time: '12:00', actual: 850, predicted: 840 },
  { time: '18:00', actual: 680, predicted: 690 },
  { time: '23:59', actual: 480, predicted: 470 },
];

const costOptimization = [
  { name: '峰谷电价优化', saving: 4500, percent: 35 },
  { name: '设备联动优化', saving: 3200, percent: 25 },
  { name: '负荷预测调度', saving: 2800, percent: 22 },
  { name: '余热回收利用', saving: 2200, percent: 18 },
];

export default function AIAnalysis() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: '您好！我是能源站AI助手，可以帮您分析能耗数据。' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { role: 'user', content: input }]);
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'assistant', content: '建议调整3#冷机至80%负载，可提升COP值约12%。' }]);
      setIsTyping(false);
    }, 1000);
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'optimization': return <Lightbulb className="w-4 h-4 text-amber-500" />;
      case 'prediction': return <TrendingUp className="w-4 h-4 text-blue-500" />;
      case 'anomaly': return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default: return <Sparkles className="w-4 h-4 text-purple-500" />;
    }
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
          <Brain className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">AI智能分析</h1>
          <p className="text-xs text-gray-500">深度学习能源优化</p>
        </div>
      </div>

      {/* AI Chat - Mobile optimized */}
      <motion.div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="p-3 border-b border-gray-100 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 flex items-center gap-2">
          <Bot className="w-4 h-4 text-purple-600" />
          <span className="font-semibold text-sm text-gray-900 dark:text-white">AI能源助手</span>
          <span className="px-1.5 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">在线</span>
        </div>
        <div className="h-48 overflow-y-auto p-3 space-y-3">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-2.5 rounded-xl text-sm ${
                msg.role === 'user' ? 'bg-purple-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-xl">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-3 border-t border-gray-100 dark:border-gray-700">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入问题..."
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button onClick={handleSend} className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Smart Insights - Single column cards */}
      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-gray-900 dark:text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />智能建议
        </h3>
        {mockInsights.map((insight) => (
          <div key={insight.id} className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-start gap-2">
              <div className="p-1.5 bg-gray-50 dark:bg-gray-700 rounded-lg">{getInsightIcon(insight.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium text-sm text-gray-900 dark:text-white truncate">{insight.title}</h4>
                  <span className="px-1.5 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">{insight.confidence}%</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">{insight.content}</p>
                {insight.potentialSaving > 0 && (
                  <p className="text-xs text-green-600 font-medium mt-1">节省 ¥{insight.potentialSaving}/月</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prediction Chart - Horizontal scroll */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-2 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-blue-500" />能耗预测
        </h3>
        <div className="overflow-x-auto -mx-3 px-3">
          <div className="min-w-[300px] h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={10} />
                <YAxis stroke="#9ca3af" fontSize={10} />
                <Tooltip />
                <Area type="monotone" dataKey="actual" stroke="#3b82f6" fillOpacity={1} fill="url(#colorActual)" name="实际" />
                <Area type="monotone" dataKey="predicted" stroke="#8b5cf6" fillOpacity={0} fill="transparent" name="预测" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Cost Optimization - Vertical layout */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="font-semibold text-sm text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-green-500" />成本优化
        </h3>
        <div className="space-y-3">
          {costOptimization.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1">
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{item.name}</span>
                <span className="text-xs text-green-600 font-semibold">¥{item.saving.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{ width: `${item.percent}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-600 dark:text-gray-400">本月预计节省</span>
            <span className="text-lg font-bold text-green-600">¥12,700</span>
          </div>
        </div>
      </div>
    </div>
  );
}
