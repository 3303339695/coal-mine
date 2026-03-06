import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, RotateCcw, ThumbsUp, ThumbsDown, ChevronDown, ChevronUp, BrainCircuit } from 'lucide-react';

interface ChatBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  thinking?: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ role, content, thinking }) => {
  const [isThinkingExpanded, setIsThinkingExpanded] = useState(true);
  const isAssistant = role === 'assistant';

  return (
    <div className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'} mb-6 group`}>
      <div className={`max-w-[85%] sm:max-w-[75%] ${isAssistant ? 'bg-white' : 'bg-zinc-900 text-white'} rounded-2xl p-4 shadow-sm border border-zinc-100`}>
        
        {/* Thinking Section */}
        {isAssistant && thinking && (
          <div className="mb-3 border-l-2 border-zinc-200 pl-3 py-1">
            <button 
              onClick={() => setIsThinkingExpanded(!isThinkingExpanded)}
              className="flex items-center gap-2 text-zinc-400 hover:text-zinc-600 transition-colors mb-1"
            >
              <BrainCircuit size={14} />
              <span className="text-[11px] font-semibold uppercase tracking-wider">思考过程</span>
              {isThinkingExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
            
            <AnimatePresence>
              {isThinkingExpanded && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-xs text-zinc-500 italic leading-relaxed">
                    {thinking}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Text Content */}
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {content}
        </div>

        {/* Action Bar */}
        {isAssistant && (
          <div className="mt-3 pt-3 border-t border-zinc-50 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-1.5 hover:bg-zinc-100 rounded-md text-zinc-400 hover:text-zinc-600 transition-all" title="复制">
              <Copy size={14} />
            </button>
            <button className="p-1.5 hover:bg-zinc-100 rounded-md text-zinc-400 hover:text-zinc-600 transition-all" title="重新生成">
              <RotateCcw size={14} />
            </button>
            <div className="h-4 w-px bg-zinc-100 mx-1" />
            <button className="p-1.5 hover:bg-zinc-100 rounded-md text-zinc-400 hover:text-emerald-600 transition-all">
              <ThumbsUp size={14} />
            </button>
            <button className="p-1.5 hover:bg-zinc-100 rounded-md text-zinc-400 hover:text-rose-600 transition-all">
              <ThumbsDown size={14} />
            </button>
          </div>
        )}
      </div>
      
      {/* Timestamp or Status (Optional) */}
      <span className="text-[10px] text-zinc-400 mt-1 px-1">
        {isAssistant ? 'Nexus AI • 刚刚' : '你 • 刚刚'}
      </span>
    </div>
  );
};
