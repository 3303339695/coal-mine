import React from 'react';
import { Settings, Shield, Bell, Database, Cloud, Palette } from 'lucide-react';

export const SettingsView: React.FC = () => {
  const sections = [
    { icon: Palette, title: '外观设置', desc: '自定义主题、字体和布局密度。' },
    { icon: Shield, title: '隐私与安全', desc: '管理数据保留和 API 密钥加密。' },
    { icon: Bell, title: '通知', desc: '配置系统警报和声音效果。' },
    { icon: Database, title: '数据管理', desc: '导出、导入或清除本地数据库。' },
    { icon: Cloud, title: '云端同步', desc: '连接外部存储以实现多设备同步。' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-white p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-zinc-900 mb-2 flex items-center gap-3">
            <Settings className="text-zinc-400" size={24} />
            全局设置
          </h2>
          <p className="text-zinc-500 text-sm">配置适用于所有聊天会话和模块的全局偏好设置。</p>
        </header>

        <div className="grid gap-4">
          {sections.map((section, i) => (
            <div key={i} className="p-4 border border-zinc-200 rounded-xl hover:border-zinc-400 transition-all cursor-pointer group">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-zinc-100 rounded-lg text-zinc-600 group-hover:bg-zinc-900 group-hover:text-white transition-colors">
                  <section.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900">{section.title}</h4>
                  <p className="text-xs text-zinc-500 mt-1">{section.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
