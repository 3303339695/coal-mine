import React, { useState } from 'react';
import { 
  Download, 
  Upload, 
  Cpu, 
  Layers, 
  MessageSquare, 
  Thermometer, 
  Zap, 
  BarChart3, 
  ChevronDown, 
  ChevronUp,
  Hash,
  FileText,
  ShieldAlert,
  UserPlus,
  RotateCcw,
  Trash2,
  Copy,
  Layout,
  Braces,
  Terminal,
  Split,
  MessageSquarePlus,
  History,
  Play
} from 'lucide-react';
import { useApi } from '../contexts/ApiContext';
import { defaultAiParams, AiParams } from '../types';

export const AiParamsPanel: React.FC = () => {
  const { aiParams: params, setAiParams: setParams } = useApi();
  const [isPresetsOpen, setIsPresetsOpen] = useState(false);
  const [presets] = useState<string[]>(['（无）', '通用助手', '创意写作', '代码专家']);

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(params, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `nexus_preset_${params.activePreset}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        
        // Map SillyTavern keys to Nexus keys
          const mapped: Partial<AiParams> = {
            mainPrompt: imported.main_prompt || imported.mainPrompt,
            auxiliaryPrompt: imported.nsfw_prompt || imported.auxiliaryPrompt,
            globalDirectives: imported.jailbreak_prompt || imported.globalDirectives,
            worldInfoTemplate: imported.world_info_template || imported.worldInfoTemplate,
            scenarioTemplate: imported.scenario_template || imported.scenarioTemplate,
            charConfigTemplate: imported.char_config_template || imported.charConfigTemplate,
            groupChatAdvancementTemplate: imported.group_chat_advancement_template || imported.groupChatAdvancementTemplate,
            newChatTemplate: imported.new_chat_template || imported.newChatTemplate,
            newGroupChatTemplate: imported.new_group_chat_template || imported.newGroupChatTemplate,
            newExampleChatTemplate: imported.new_example_chat_template || imported.newExampleChatTemplate,
            continueTemplate: imported.continue_template || imported.continueTemplate,
            emptyMessageTemplate: imported.empty_message_template || imported.emptyMessageTemplate,
            worldInfo: imported.world_info || imported.worldInfo,
            scenario: imported.scenario || imported.scenario,
            charName: imported.name || imported.charName,
            charPersonality: imported.description || imported.charPersonality,
            temperature: imported.temp ?? imported.temperature,
          topP: imported.top_p ?? imported.topP,
          presencePenalty: imported.presence_penalty ?? imported.presencePenalty,
          frequencyPenalty: imported.frequency_penalty ?? imported.frequencyPenalty,
          contextLength: imported.max_context ?? imported.contextLength,
          maxResponseLength: imported.max_length ?? imported.maxResponseLength,
          seed: imported.seed ?? imported.seed,
        };

        // Remove undefined values
        Object.keys(mapped).forEach(key => {
          if (mapped[key as keyof AiParams] === undefined) {
            delete mapped[key as keyof AiParams];
          }
        });

        setParams({ ...params, ...mapped });
      } catch (err) {
        alert('导入失败：无效的 JSON 文件');
      }
    };
    reader.readAsText(file);
  };

  const handlePasteToInput = () => {
    const combined = `${params.mainPrompt}\n\n${params.auxiliaryPrompt}`.trim();
    if (combined) {
      window.dispatchEvent(new CustomEvent('nexus:paste-prompt', { detail: combined }));
    }
  };

  const resetAiHelpPrompt = () => {
    setParams({ ...params, aiHelpPrompt: defaultAiParams.aiHelpPrompt });
  };

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      <div className="p-6 border-b border-zinc-100 bg-white flex items-center justify-between">
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">AI 参数设置</h2>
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
        {/* Streaming */}
        <section className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl border border-zinc-100">
          <div className="flex items-center gap-3">
            <Zap size={16} className={params.streaming ? "text-amber-500" : "text-zinc-300"} />
            <span className="text-xs font-bold text-zinc-700">流式传输</span>
          </div>
          <button 
            onClick={() => setParams({...params, streaming: !params.streaming})}
            className={`w-10 h-5 rounded-full transition-all relative ${params.streaming ? 'bg-zinc-900' : 'bg-zinc-200'}`}
          >
            <div className={`absolute top-1 w-3 h-3 rounded-full bg-white transition-all ${params.streaming ? 'left-6' : 'left-1'}`} />
          </button>
        </section>

        {/* Temperature, Penalties, Top P, Context, Max Response, Seed */}
        <div className="grid grid-cols-1 gap-4">
          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <Thermometer size={14} />
                温度 (Temperature)
              </label>
              <span className="text-[10px] font-mono text-zinc-900">{params.temperature.toFixed(2)}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="2" 
              step="0.01"
              value={params.temperature}
              onChange={(e) => setParams({...params, temperature: parseFloat(e.target.value)})}
              className="w-full accent-zinc-900 h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer"
            />
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">频率惩罚</label>
              <span className="text-[10px] font-mono text-zinc-900">{params.frequencyPenalty.toFixed(2)}</span>
            </div>
            <input 
              type="range" min="-2" max="2" step="0.01"
              value={params.frequencyPenalty}
              onChange={(e) => setParams({...params, frequencyPenalty: parseFloat(e.target.value)})}
              className="w-full accent-zinc-900 h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer"
            />
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">存在惩罚</label>
              <span className="text-[10px] font-mono text-zinc-900">{params.presencePenalty.toFixed(2)}</span>
            </div>
            <input 
              type="range" min="-2" max="2" step="0.01"
              value={params.presencePenalty}
              onChange={(e) => setParams({...params, presencePenalty: parseFloat(e.target.value)})}
              className="w-full accent-zinc-900 h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer"
            />
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <BarChart3 size={14} />
                Top P
              </label>
              <span className="text-[10px] font-mono text-zinc-900">{params.topP.toFixed(2)}</span>
            </div>
            <input 
              type="range" min="0" max="1" step="0.01"
              value={params.topP}
              onChange={(e) => setParams({...params, topP: parseFloat(e.target.value)})}
              className="w-full accent-zinc-900 h-1.5 bg-zinc-100 rounded-lg appearance-none cursor-pointer"
            />
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <Layers size={14} />
                上下文长度
              </label>
              <input 
                type="number" 
                value={params.contextLength}
                onChange={(e) => setParams({...params, contextLength: parseInt(e.target.value) || 0})}
                className="w-20 px-2 py-1 bg-zinc-100 border border-zinc-200 rounded text-[10px] font-mono text-right"
              />
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <MessageSquare size={14} />
                最大回复长度
              </label>
              <input 
                type="number" 
                value={params.maxResponseLength}
                onChange={(e) => setParams({...params, maxResponseLength: parseInt(e.target.value) || 0})}
                className="w-20 px-2 py-1 bg-zinc-100 border border-zinc-200 rounded text-[10px] font-mono text-right"
              />
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
                <Hash size={14} />
                种子 (Seed)
              </label>
              <input 
                type="number" 
                value={params.seed}
                onChange={(e) => setParams({...params, seed: parseInt(e.target.value) || -1})}
                className="w-24 px-2 py-1 bg-zinc-100 border border-zinc-200 rounded text-[10px] font-mono text-right"
                placeholder="-1 为随机"
              />
            </div>
          </section>
        </div>

        <div className="h-px bg-zinc-100" />

        {/* Feature Toggles */}
        <section className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-xs font-bold text-zinc-700">启用函数调用</span>
            <input 
              type="checkbox" 
              checked={params.enableFunctionCalling}
              onChange={(e) => setParams({...params, enableFunctionCalling: e.target.checked})}
              className="accent-zinc-900"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-xs font-bold text-zinc-700">Send inline media</span>
            <input 
              type="checkbox" 
              checked={params.sendInlineMedia}
              onChange={(e) => setParams({...params, sendInlineMedia: e.target.checked})}
              className="accent-zinc-900"
            />
          </label>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* Generation Parameters */}
        <section className="space-y-3">
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-zinc-400 uppercase">图片画质</span>
            <select 
              value={params.imageQuality}
              onChange={(e) => setParams({...params, imageQuality: e.target.value as any})}
              className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs"
            >
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-zinc-400 uppercase">推理强度</span>
            <select 
              value={params.inferenceStrength}
              onChange={(e) => setParams({...params, inferenceStrength: e.target.value as any})}
              className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs"
            >
              <option value="auto">自动</option>
              <option value="low">低</option>
              <option value="medium">中</option>
              <option value="high">高</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <span className="text-[9px] font-bold text-zinc-400 uppercase">Verbosity</span>
            <select 
              value={params.verbosity}
              onChange={(e) => setParams({...params, verbosity: e.target.value as any})}
              className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs"
            >
              <option value="auto">Auto</option>
              <option value="concise">简洁</option>
              <option value="detailed">详细</option>
            </select>
          </div>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* Prompt Templates */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <FileText size={14} />
            提示词模板管理
          </label>
          
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-zinc-400 uppercase">主要提示词</span>
                <button 
                  onClick={() => setParams({...params, mainPrompt: ''})}
                  className="text-zinc-400 hover:text-rose-500 transition-colors"
                  title="清空"
                >
                  <Trash2 size={10} />
                </button>
              </div>
              <textarea 
                value={params.mainPrompt}
                onChange={(e) => setParams({...params, mainPrompt: e.target.value})}
                placeholder="角色人设、语气要求..."
                className="w-full h-24 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-zinc-400 uppercase">辅助提示词</span>
                <button 
                  onClick={() => setParams({...params, auxiliaryPrompt: ''})}
                  className="text-zinc-400 hover:text-rose-500 transition-colors"
                  title="清空"
                >
                  <Trash2 size={10} />
                </button>
              </div>
              <textarea 
                value={params.auxiliaryPrompt}
                onChange={(e) => setParams({...params, auxiliaryPrompt: e.target.value})}
                placeholder="回复长度、格式要求..."
                className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
              />
            </div>

            <button 
              onClick={handlePasteToInput}
              className="w-full py-2 bg-zinc-900 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200"
            >
              <Copy size={12} />
              粘贴到输入框
            </button>
          </div>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* Global Directives */}
        <section className="space-y-3">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert size={14} />
            全局指令注入
          </label>
          <textarea 
            value={params.globalDirectives}
            onChange={(e) => setParams({...params, globalDirectives: e.target.value})}
            placeholder="长期生效的隐形指令..."
            className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
          />
          <p className="text-[9px] text-zinc-400 leading-relaxed">指令不会显示在聊天界面，但会自动附加到每一轮对话的上下文头部。</p>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* AI Help Prompt */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
              <UserPlus size={14} />
              AI 帮答提示词
            </label>
            <button 
              onClick={resetAiHelpPrompt}
              className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors"
              title="重置为默认"
            >
              <RotateCcw size={12} />
            </button>
          </div>
          <textarea 
            value={params.aiHelpPrompt}
            onChange={(e) => setParams({...params, aiHelpPrompt: e.target.value})}
            className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all font-mono"
          />
          <p className="text-[9px] text-zinc-400 leading-relaxed">支持变量: <code className="text-zinc-600 font-bold">{"{{user}}"}</code>, <code className="text-zinc-600 font-bold">{"{{char}}"}</code></p>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* Character & Scenario Settings */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <UserPlus size={14} />
            角色与场景设定
          </label>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">角色名称 (char)</span>
              <input 
                type="text"
                value={params.charName}
                onChange={(e) => setParams({...params, charName: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs"
                placeholder="Nexus"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">角色性格 (personality)</span>
              <textarea 
                value={params.charPersonality}
                onChange={(e) => setParams({...params, charPersonality: e.target.value})}
                className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
                placeholder="性格描述..."
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">当前场景 (scenario)</span>
              <textarea 
                value={params.scenario}
                onChange={(e) => setParams({...params, scenario: e.target.value})}
                className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
                placeholder="对话发生的背景、地点、氛围..."
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">世界背景 (worldInfo)</span>
              <textarea 
                value={params.worldInfo}
                onChange={(e) => setParams({...params, worldInfo: e.target.value})}
                className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-xs resize-none outline-none focus:border-zinc-300 transition-all"
                placeholder="宏观的世界观、历史、设定..."
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-zinc-100" />

        {/* Advanced Formatting Templates */}
        <section className="space-y-4">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <Braces size={14} />
            高级格式化模板
          </label>

          <div className="space-y-4">
            {/* World Info */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">世界信息格式模板</span>
              <input 
                type="text"
                value={params.worldInfoTemplate}
                onChange={(e) => setParams({...params, worldInfoTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                placeholder="{0}"
              />
            </div>

            {/* Scenario */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">场景格式模板</span>
              <input 
                type="text"
                value={params.scenarioTemplate}
                onChange={(e) => setParams({...params, scenarioTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                placeholder="{{scenario}}"
              />
            </div>

            {/* Character Config */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">角色设定格式模板</span>
              <input 
                type="text"
                value={params.charConfigTemplate}
                onChange={(e) => setParams({...params, charConfigTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                placeholder="{{char}}, {{personality}}"
              />
            </div>

            {/* Group Chat Advancement */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">群聊推进提示词模板</span>
              <input 
                type="text"
                value={params.groupChatAdvancementTemplate}
                onChange={(e) => setParams({...params, groupChatAdvancementTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                placeholder="{{char}}"
              />
            </div>

            {/* New Chat Markers */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-zinc-400 uppercase">新聊天</span>
                <input 
                  type="text"
                  value={params.newChatTemplate}
                  onChange={(e) => setParams({...params, newChatTemplate: e.target.value})}
                  className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-zinc-400 uppercase">新群聊</span>
                <input 
                  type="text"
                  value={params.newGroupChatTemplate}
                  onChange={(e) => setParams({...params, newGroupChatTemplate: e.target.value})}
                  className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
                />
              </div>
            </div>

            {/* New Example Chat */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">新示例聊天</span>
              <input 
                type="text"
                value={params.newExampleChatTemplate}
                onChange={(e) => setParams({...params, newExampleChatTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
              />
            </div>

            {/* Continue Template */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">继续推进模板</span>
              <textarea 
                value={params.continueTemplate}
                onChange={(e) => setParams({...params, continueTemplate: e.target.value})}
                className="w-full h-20 p-2 bg-zinc-50 border border-zinc-100 rounded-lg text-[10px] resize-none outline-none focus:border-zinc-300 transition-all font-mono"
              />
            </div>

            {/* Empty Message */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-bold text-zinc-400 uppercase">替换空消息</span>
              <input 
                type="text"
                value={params.emptyMessageTemplate}
                onChange={(e) => setParams({...params, emptyMessageTemplate: e.target.value})}
                className="w-full px-2 py-1.5 bg-zinc-50 border border-zinc-100 rounded text-xs font-mono"
              />
            </div>
          </div>
        </section>

        <div className="h-px bg-zinc-100" />
      </div>
    </div>
  );
};
