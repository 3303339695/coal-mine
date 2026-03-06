import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ApiConfig, defaultApiConfig, testConnection } from '../services/api/client';
import { AiParams, defaultAiParams } from '../types';

export type ApiStatus = 'idle' | 'connecting' | 'connected' | 'error';

interface ApiContextType {
  config: ApiConfig;
  setConfig: (config: ApiConfig) => void;
  status: ApiStatus;
  setStatus: (status: ApiStatus) => void;
  availableModels: string[];
  setAvailableModels: (models: string[]) => void;
  aiParams: AiParams;
  setAiParams: (params: AiParams) => void;
  testResult: string | null;
  setTestResult: (result: string | null) => void;
  checkConnection: () => Promise<boolean>;
}

const ApiContext = createContext<ApiContextType | undefined>(undefined);

export const ApiProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<ApiConfig>(() => {
    const saved = localStorage.getItem('nexus_api_config');
    return saved ? JSON.parse(saved) : defaultApiConfig;
  });

  const [status, setStatus] = useState<ApiStatus>(() => {
    const savedStatus = localStorage.getItem('nexus_api_status');
    return (savedStatus as ApiStatus) || 'idle';
  });

  const [availableModels, setAvailableModels] = useState<string[]>(() => {
    try {
      const savedModels = localStorage.getItem('nexus_api_models');
      if (savedModels) {
        const parsed = JSON.parse(savedModels);
        return Array.isArray(parsed) ? parsed : [];
      }
    } catch (e) {
      console.error('Failed to parse saved models:', e);
    }
    return [];
  });

  const [testResult, setTestResult] = useState<string | null>(null);

  const [aiParams, setAiParams] = useState<AiParams>(() => {
    const saved = localStorage.getItem('nexus_ai_params');
    return saved ? JSON.parse(saved) : defaultAiParams;
  });

  // 自动保存配置
  useEffect(() => {
    localStorage.setItem('nexus_api_config', JSON.stringify(config));
  }, [config]);

  // 自动保存 AI 参数
  useEffect(() => {
    localStorage.setItem('nexus_ai_params', JSON.stringify(aiParams));
  }, [aiParams]);

  // 自动保存状态
  useEffect(() => {
    localStorage.setItem('nexus_api_status', status);
  }, [status]);

  // 自动保存模型列表
  useEffect(() => {
    localStorage.setItem('nexus_api_models', JSON.stringify(availableModels));
  }, [availableModels]);

  // 当关键配置改变时，重置连接状态
  useEffect(() => {
    if (status === 'connected' || status === 'error') {
      setStatus('idle');
    }
  }, [config.endpoint, config.apiKey, config.type]);

  const checkConnection = async () => {
    if (!config.endpoint) {
      setStatus('idle');
      return false;
    }
    setStatus('connecting');
    const success = await testConnection(config);
    setStatus(success ? 'connected' : 'error');
    return success;
  };

  return (
    <ApiContext.Provider value={{ 
      config, setConfig, status, setStatus, 
      availableModels, setAvailableModels, 
      aiParams, setAiParams,
      testResult, setTestResult,
      checkConnection 
    }}>
      {children}
    </ApiContext.Provider>
  );
};

export const useApi = () => {
  const context = useContext(ApiContext);
  if (context === undefined) {
    throw new Error('useApi must be used within an ApiProvider');
  }
  return context;
};
