import React from 'react';
import { Virtuoso } from 'react-virtuoso';
import { ChatBubble } from './ChatBubble';
import { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  isTyping: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, isTyping }) => {
  return (
    <div className="flex-1 bg-zinc-50/30 relative">
      <Virtuoso
        data={messages || []}
        initialTopMostItemIndex={Math.max(0, (messages?.length || 0) - 1)} // Start at the bottom
        followOutput="smooth" // Auto-scroll to bottom on new messages
        className="no-scrollbar"
        style={{ height: '100%' }}
        itemContent={(index, msg) => (
          <div className={`px-4 sm:px-6 ${index === 0 ? 'pt-6' : ''} ${index === (messages?.length || 0) - 1 ? 'pb-24' : ''}`}>
            <div className="max-w-3xl mx-auto">
              <ChatBubble 
                role={msg.role}
                content={msg.content}
                thinking={msg.thinking}
              />
            </div>
          </div>
        )}
      />
      {isTyping && (
        <div className="absolute bottom-28 left-0 right-0 flex justify-center pointer-events-none">
          <div className="bg-white/80 backdrop-blur-sm border border-zinc-100 px-4 py-2 rounded-full shadow-sm text-[10px] font-medium text-zinc-400 flex items-center gap-2 animate-pulse">
            <div className="flex gap-1">
              <div className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-1 h-1 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            Nexus 正在思考...
          </div>
        </div>
      )}
    </div>
  );
};
