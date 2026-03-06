import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Key, Globe, Cpu, Send, CheckCircle2, AlertCircle, Eye, EyeOff, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { sendTestMessage, fetchModels } from '../services/api/client';
import { useApi } from '../contexts/ApiContext';

export const ApiConfigPanel: React.FC = () => {
  const { 
    config, setConfig, status, setStatus, 
    checkConnection, availableModels, setAvailableModels, 
    testResult, setTestResult 
  } = useApi();
  const [showKey, setShowKey] = useState(false);
  const [isModelsOpen, setIsModelsOpen] = useState(false);
  const [isFetchingModels, setIsFetchingModels] = useState(false);

  const handleConnect = async () => {
    const success = await checkConnection();
    if (success) {
      handleRefreshModels();
    }
  };

  const handleRefreshModels = async () => {
    setIsFetchingModels(true);
    try {
      const models = await fetchModels(config);
      setAvailableModels(models);
      setIsModelsOpen(true);
    } catch (error) {
      setTestResult(`获取模型列表失败: ${error instanceof Error ? error.message : String(error)}`);
      setAvailableModels([]);
    } finally {
      setIsFetchingModels(false);
    }
  };

  const handleTestMessage = async () => {
    setTestResult(`正在向模型 [${config.model}] 发送测试消息...`);
    const result = await sendTestMessage(config);
    setTestResult(result);
  };

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="p-6 border-b border-zinc-100 bg-white flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">API 配置</h2>
        <div className="flex items-center gap-2">
          {status === 'connected' && <CheckCircle2 size={20} className="text-emerald-500" />}
          {status === 'error' && <AlertCircle size={20} className="text-rose-500" />}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full space-y-8">
        {/* API Type */}
        <section className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">API 类型</label>
          <select 
            value={config.type}
            onChange={(e) => setConfig({...config, type: e.target.value as any})}
            className="w-full px-3 py-2 bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          >
            <option value="chat">聊天补全 (Chat Completion)</option>
            <option value="text">文本补全 (Text Completion)</option>
            <option value="horde">AI Horde</option>
          </select>
        </section>

        {/* Source */}
        <section className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">聊天补全来源</label>
          <select 
            value={config.source}
            onChange={(e) => setConfig({...config, source: e.target.value})}
            className="w-full px-3 py-2 bg-zinc-100 border border-zinc-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          >
            <option value="自定义（兼容 OpenAI）">自定义（兼容 OpenAI）</option>
            <option value="OpenAI">OpenAI</option>
            <option value="Anthropic">Anthropic</option>
            <option value="Gemini">Gemini</option>
          </select>
        </section>

        {/* Endpoint */}
        <section className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">自定义端点 (Base URL)</label>
          <div className="relative">
            <Globe size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              placeholder="https://api.example.com/v1"
              value={config.endpoint}
              onChange={(e) => setConfig({...config, endpoint: e.target.value})}
              className="w-full pl-9 pr-3 py-2 bg-zinc-100 border border-zinc-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>
        </section>

        {/* API Key */}
        <section className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">自定义 API 密钥</label>
          <div className="relative">
            <Key size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type={showKey ? 'text' : 'password'}
              placeholder="sk-..."
              value={config.apiKey}
              onChange={(e) => setConfig({...config, apiKey: e.target.value})}
              className="w-full pl-9 pr-10 py-2 bg-zinc-100 border border-zinc-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            />
            <button 
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
            >
              {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
        </section>

        {/* Model Name */}
        <section className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">输入模型名</label>
          <div className="relative">
            <Cpu size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              placeholder="gpt-3.5-turbo"
              value={config.model}
              onChange={(e) => setConfig({...config, model: e.target.value})}
              className="w-full pl-9 pr-3 py-2 bg-zinc-100 border border-zinc-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            />
          </div>
        </section>

        {/* Available Models */}
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setIsModelsOpen(!isModelsOpen)}
              className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider hover:text-zinc-900 transition-colors"
            >
              可用模型
              {isModelsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            <button 
              onClick={handleRefreshModels}
              disabled={isFetchingModels}
              className="p-1 text-zinc-400 hover:text-zinc-900 disabled:opacity-50 transition-all"
              title="刷新模型列表"
            >
              <RefreshCw size={12} className={isFetchingModels ? 'animate-spin' : ''} />
            </button>
          </div>
          {isModelsOpen && (
            <div className="p-2 bg-zinc-50 border border-zinc-200 rounded-lg space-y-1 max-h-40 overflow-y-auto">
              {availableModels && availableModels.length > 0 ? (
                availableModels.map(m => (
                  <button 
                    key={m}
                    onClick={() => setConfig({...config, model: m})}
                    className={`w-full text-left px-2 py-1.5 rounded text-[10px] transition-colors ${
                      config.model === m ? 'bg-zinc-900 text-white' : 'hover:bg-zinc-200'
                    }`}
                  >
                    {m}
                  </button>
                ))
              ) : (
                <div className="text-[10px] text-zinc-400 text-center py-2 italic">未获取到模型列表</div>
              )}
            </div>
          )}
        </section>

        {/* Actions */}
        <div className="pt-4 space-y-3">
          <button 
            onClick={handleConnect}
            disabled={status === 'connecting'}
            className={`w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
              status === 'connecting' 
                ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                : 'bg-zinc-900 text-white hover:bg-zinc-800 shadow-lg shadow-zinc-900/10'
            }`}
          >
            {status === 'connecting' ? '正在连接...' : '连接端点'}
          </button>
          
          <button 
            onClick={handleTestMessage}
            disabled={status !== 'connected'}
            className={`w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
              status === 'connected'
                ? 'bg-white border border-zinc-900 text-zinc-900 hover:bg-zinc-50'
                : 'bg-zinc-50 border border-zinc-200 text-zinc-300 cursor-not-allowed'
            }`}
          >
            <Send size={14} />
            发送测试消息
          </button>
        </div>

        {/* Test Result */}
        {testResult && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-3 rounded-xl text-[10px] font-mono leading-relaxed relative group ${
              testResult.includes('522') ? 'bg-rose-50 border border-rose-200 text-rose-700' : 'bg-zinc-900 text-zinc-300'
            }`}
          >
            <button 
              onClick={() => setTestResult(null)}
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              ×
            </button>
            <div className="whitespace-pre-wrap">
              {testResult.includes('522') && (
                <div className="font-bold mb-1 flex items-center gap-1">
                  <AlertCircle size={10} />
                  连接超时建议:
                </div>
              )}
              {testResult}
              {testResult.includes('522') && (
                <div className="mt-2 text-[9px] opacity-80 border-t border-rose-200 pt-2">
                  这通常是由于中转服务器无法连接到上游模型（如 Anthropic）导致的。
                  建议稍后重试，或联系您的 API 提供商。
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
