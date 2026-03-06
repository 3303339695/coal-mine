import React, { useState, useRef, useEffect } from 'react';
import { Image, Paperclip, Mic, Send, Globe, Sparkles, Command, Play } from 'lucide-react';
import { useChat } from '../contexts/ChatContext';

interface InputAreaProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

export const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, disabled }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { aiHelpReply, continueMessage, messages } = useChat();

  const handleSend = () => {
    if (input.trim() && !disabled) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    const handlePaste = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (typeof detail === 'string') {
        setInput(prev => prev ? `${prev}\n${detail}` : detail);
      }
    };
    window.addEventListener('nexus:paste-prompt', handlePaste);
    return () => window.removeEventListener('nexus:paste-prompt', handlePaste);
  }, []);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 300)}px`;
    }
  }, [input]);

  return (
    <div className="p-4 bg-white border-t border-zinc-100 sticky bottom-0 z-40">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-zinc-50 rounded-2xl border border-zinc-200 focus-within:border-zinc-400 focus-within:ring-1 focus-within:ring-zinc-400 transition-all shadow-sm">
          <textarea 
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="问问 Nexus 任何事情..."
            className="w-full bg-transparent p-4 pb-12 resize-none outline-none text-sm min-h-[100px] max-h-[300px]"
            rows={1}
            disabled={disabled}
          />
          
          {/* Input Box Function Bar */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button className="p-2 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors" title="上传图片">
                <Image size={18} />
              </button>
              <button className="p-2 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors" title="添加附件">
                <Paperclip size={18} />
              </button>
              <button className="p-2 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors" title="语音输入">
                <Mic size={18} />
              </button>
              <div className="h-5 w-px bg-zinc-200 mx-1" />
              <button className="flex items-center gap-1.5 px-2 py-1 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors text-xs font-medium">
                <Globe size={14} />
                联网搜索
              </button>
              <button 
                onClick={aiHelpReply}
                disabled={disabled}
                className="flex items-center gap-1.5 px-2 py-1 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors text-xs font-medium disabled:opacity-50"
              >
                <Sparkles size={14} />
                AI帮答
              </button>
              <button 
                onClick={continueMessage}
                disabled={disabled || messages.length === 0}
                className="flex items-center gap-1.5 px-2 py-1 hover:bg-zinc-200 rounded-lg text-zinc-500 transition-colors text-xs font-medium disabled:opacity-50"
              >
                <Play size={14} />
                继续
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 text-[10px] font-medium text-zinc-400 bg-zinc-200/50 px-2 py-1 rounded-md">
                <Command size={10} />
                <span>Enter 发送</span>
              </div>
              <button 
                onClick={handleSend}
                disabled={disabled || !input.trim()}
                className={`p-2 rounded-xl transition-colors shadow-lg shadow-zinc-200 ${disabled || !input.trim() ? 'bg-zinc-200 text-zinc-400 cursor-not-allowed' : 'bg-zinc-900 text-white hover:bg-zinc-800'}`}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <p className="text-[10px] text-zinc-400 text-center mt-3">
          Nexus 可能会出错。请核实重要信息。
        </p>
      </div>
    </div>
  );
};
