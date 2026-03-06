import React from 'react';
import { FileJson, Regex, BarChart3 } from 'lucide-react';

export const PresetsIntroView: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-white">
      <div className="max-w-4xl mx-auto w-full p-8 space-y-8">
        <header className="space-y-4 border-b border-zinc-100 pb-8">
          <div className="flex items-center gap-3 text-zinc-900">
            <FileJson size={32} strokeWidth={1.5} />
            <h1 className="text-3xl font-bold tracking-tight">预设、正则与 Logit</h1>
          </div>
          <p className="text-lg text-zinc-500 leading-relaxed max-w-2xl">
            SillyTavern 最核心的底层输出控制与提示词复用工具。通过精细化配置，您可以完全掌控 AI 的输出风格、逻辑与格式。
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm">
              <FileJson size={20} />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">预设 (Presets)</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              保存和加载常用的生成参数组合。包括温度、惩罚系数、上下文长度等核心参数。支持导入/导出，方便在不同场景下快速切换。
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm">
              <Regex size={20} />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">正则 (Regex)</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              使用正则表达式对 AI 的输出进行后处理。可以用于替换特定词汇、格式化文本、隐藏思维链或添加自定义的文本修饰。
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-900 shadow-sm">
              <BarChart3 size={20} />
            </div>
            <h3 className="text-lg font-bold text-zinc-900">Logit 偏置</h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              直接干预模型生成特定 Token 的概率。增加正值可提高生成概率，增加负值可降低甚至禁止生成特定词汇。
            </p>
          </div>
        </div>

        <section className="space-y-6 pt-8">
          <h2 className="text-xl font-bold text-zinc-900">功能详解</h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-500">1</div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-zinc-900">提示词片段管理</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  在“预设”模块中，您可以管理常用的提示词片段。这些片段可以被快速插入到主提示词或角色设定中，实现模块化的提示词构建。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-500">2</div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-zinc-900">正则脚本</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  支持 JavaScript 风格的正则表达式。您可以编写复杂的替换逻辑，甚至通过脚本实现动态的文本处理。
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-6 h-6 rounded-full bg-zinc-100 flex items-center justify-center text-xs font-bold text-zinc-500">3</div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-zinc-900">Logit 精细控制</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  通过 Logit 偏置，您可以微调模型的“词汇表”。例如，禁止模型使用某些口头禅，或者强制模型使用特定的专业术语。
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
