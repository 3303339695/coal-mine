import React from 'react';
import { useApi } from '../contexts/ApiContext';
import { Plus, Trash2, Edit2, AlertCircle } from 'lucide-react';

export const LogitPanel: React.FC = () => {
  const { aiParams, setAiParams } = useApi();

  const handleAddLogit = () => {
    setAiParams({
      ...aiParams,
      logitBias: [...aiParams.logitBias, { token: '', strength: 0, enabled: true }]
    });
  };

  const handleRemoveLogit = (index: number) => {
    const newLogits = aiParams.logitBias.filter((_, i) => i !== index);
    setAiParams({ ...aiParams, logitBias: newLogits });
  };

  const handleUpdateLogit = (index: number, field: string, value: any) => {
    const newLogits = [...aiParams.logitBias];
    newLogits[index] = { ...newLogits[index], [field]: value };
    setAiParams({ ...aiParams, logitBias: newLogits });
  };

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="p-6 border-b border-zinc-100 bg-white flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Logit 偏置</h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleAddLogit}
            className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all" 
            title="添加 Logit 规则"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full space-y-8">
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 leading-relaxed">
            Logit 偏置可以直接干预模型生成特定 Token 的概率。正值增加生成概率，负值降低生成概率（-100 通常意味着禁止生成）。
            请谨慎使用，过强的偏置可能导致模型输出乱码或逻辑混乱。
          </p>
        </div>

        <div className="space-y-4">
          {aiParams.logitBias.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-zinc-100 rounded-2xl">
              <p className="text-sm text-zinc-400">暂无 Logit 偏置规则</p>
              <button 
                onClick={handleAddLogit}
                className="mt-4 px-4 py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg hover:bg-zinc-800 transition-colors"
              >
                添加规则
              </button>
            </div>
          ) : (
            aiParams.logitBias.map((logit, index) => (
              <div key={index} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl space-y-3 group hover:border-zinc-200 transition-all">
                <div className="flex items-center gap-3">
                  <input 
                    type="text" 
                    placeholder="Token / 词汇"
                    value={logit.token}
                    onChange={(e) => handleUpdateLogit(index, 'token', e.target.value)}
                    className="flex-1 px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                  />
                  <div className="w-24 flex items-center gap-2">
                    <input 
                      type="number" 
                      placeholder="0"
                      value={logit.strength}
                      onChange={(e) => handleUpdateLogit(index, 'strength', parseFloat(e.target.value))}
                      className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10 text-center"
                    />
                  </div>
                  <button 
                    onClick={() => handleRemoveLogit(index)}
                    className="p-2 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">偏置强度: {logit.strength}</span>
                  <input 
                    type="range" 
                    min="-100" 
                    max="100" 
                    step="1"
                    value={logit.strength}
                    onChange={(e) => handleUpdateLogit(index, 'strength', parseFloat(e.target.value))}
                    className="w-48 h-1 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-zinc-900"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
