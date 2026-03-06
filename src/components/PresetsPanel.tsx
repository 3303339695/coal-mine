import React from 'react';
import { useApi } from '../contexts/ApiContext';
import { Upload, Download, Plus, Trash2, Edit2, CheckCircle2, XCircle } from 'lucide-react';

export const PresetsPanel: React.FC = () => {
  const { aiParams, setAiParams } = useApi();

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const content = JSON.parse(event.target?.result as string);
          setAiParams({ ...aiParams, ...content });
          alert('预设导入成功！');
        } catch (error) {
          alert('导入失败：无效的 JSON 文件');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(aiParams, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "ai_preset.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="p-6 border-b border-zinc-100 bg-white flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">预设管理</h2>
        <div className="flex items-center gap-1">
          <label className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all cursor-pointer" title="导入预设">
            <Upload size={20} />
            <input type="file" className="hidden" accept=".json" onChange={handleImport} />
          </label>
          <button onClick={handleExport} className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all" title="导出预设">
            <Download size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 max-w-3xl mx-auto w-full space-y-8">
        {/* Active Preset */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">当前激活的预设</label>
            <span className="text-xs font-mono bg-zinc-100 px-2 py-1 rounded text-zinc-600">{aiParams.activePreset}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['Default', 'Creative', 'Precise', 'Roleplay'].map(preset => (
              <button
                key={preset}
                onClick={() => setAiParams({...aiParams, activePreset: preset})}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all border ${
                  aiParams.activePreset === preset
                    ? 'bg-zinc-900 text-white border-zinc-900 shadow-lg shadow-zinc-900/10'
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </section>

        {/* Prompt Snippets */}
        <section className="space-y-4 pt-4 border-t border-zinc-100">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">提示词片段管理</label>
            <button className="flex items-center gap-1 text-xs font-bold text-zinc-900 hover:text-zinc-700 transition-colors">
              <Plus size={14} />
              新建片段
            </button>
          </div>
          
          <div className="space-y-3">
            {aiParams.promptSnippets.length === 0 ? (
              <div className="p-8 text-center border-2 border-dashed border-zinc-100 rounded-2xl">
                <p className="text-sm text-zinc-400">暂无提示词片段</p>
              </div>
            ) : (
              aiParams.promptSnippets.map((snippet, index) => (
                <div key={index} className="p-4 bg-zinc-50 border border-zinc-100 rounded-xl flex items-center justify-between group hover:border-zinc-200 transition-all">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => {
                        const newSnippets = [...aiParams.promptSnippets];
                        newSnippets[index].enabled = !newSnippets[index].enabled;
                        setAiParams({...aiParams, promptSnippets: newSnippets});
                      }}
                      className={`transition-colors ${snippet.enabled ? 'text-emerald-500' : 'text-zinc-300'}`}
                    >
                      {snippet.enabled ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                    </button>
                    <span className="text-sm font-medium text-zinc-900">{snippet.name}</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-200 rounded-lg transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => {
                        const newSnippets = aiParams.promptSnippets.filter((_, i) => i !== index);
                        setAiParams({...aiParams, promptSnippets: newSnippets});
                      }}
                      className="p-1.5 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
