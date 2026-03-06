import React, { useState } from 'react';
import { Header } from './components/Header';
import { SidebarLeft } from './components/SidebarLeft';
import { SidebarRight } from './components/SidebarRight';
import { ChatInterface } from './components/ChatInterface';
import { InputArea } from './components/InputArea';
import { SettingsView } from './components/SettingsView';
import { CodeIntroView } from './components/CodeIntroView';
import { ApiConfigPanel } from './components/ApiConfigPanel';
import { AiParamsPanel } from './components/AiParamsPanel';
import { PresetsIntroView } from './components/PresetsIntroView';
import { PresetsPanel } from './components/PresetsPanel';
import { RegexPanel } from './components/RegexPanel';
import { LogitPanel } from './components/LogitPanel';
import { ViewType } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { useChat } from './contexts/ChatContext';
import { X } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<ViewType>('chat');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [expandedModule, setExpandedModule] = useState<string | null>(null);
  const { messages, isTyping, sendMessage, clearHistory } = useChat();

  const renderMainContent = () => {
    switch (view) {
      case 'chat':
        return (
          <div className="flex flex-col h-full relative">
            <ChatInterface messages={messages} isTyping={isTyping} />
            <InputArea onSendMessage={sendMessage} disabled={isTyping} />
          </div>
        );
      case 'settings':
        return <CodeIntroView />;
      case 'presets':
        return <PresetsIntroView />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center bg-zinc-50 text-zinc-400">
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-widest mb-2">模块建设中</p>
              <p className="text-xs">{view} 界面即将推出。</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white overflow-hidden">
      {/* Title Bar */}
      <Header 
        leftOpen={leftOpen} 
        setLeftOpen={setLeftOpen}
        rightOpen={rightOpen}
        setRightOpen={setRightOpen}
        onNewChat={() => setView('chat')}
      />
      
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar */}
        <AnimatePresence initial={false}>
          {leftOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 256, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="overflow-hidden h-full flex-shrink-0"
            >
              <SidebarLeft 
                activeView={view} 
                setView={setView}
                setExpandedModule={setExpandedModule}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Interface */}
        <main className="flex-1 flex flex-col h-full overflow-hidden relative border-r border-zinc-100">
          {renderMainContent()}
          
          {/* Expanded Module Panel */}
          <AnimatePresence mode="wait">
            {expandedModule && (
              <motion.div
                className="absolute inset-0 z-50 bg-white"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                {expandedModule === 'api' && <ApiConfigPanel />}
                {expandedModule === 'params' && <AiParamsPanel />}
                {expandedModule === 'presets' && <PresetsPanel />}
                {expandedModule === 'regex' && <RegexPanel />}
                {expandedModule === 'logit' && <LogitPanel />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Right Sidebar */}
        <AnimatePresence initial={false}>
          {rightOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 288, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="overflow-hidden h-full flex-shrink-0"
            >
              <SidebarRight 
                activeView={view} 
                expandedModule={expandedModule}
                setExpandedModule={setExpandedModule}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
