import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Message, AiParams } from '../types';
import { useApi } from './ApiContext';
import { sendMessageToGemini } from '../services/geminiService';

interface ChatContextType {
  messages: Message[];
  setMessages: (messages: Message[]) => void;
  isTyping: boolean;
  sendMessage: (content: string) => Promise<void>;
  continueMessage: () => Promise<void>;
  aiHelpReply: () => Promise<void>;
  clearHistory: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('nexus_chat_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [isTyping, setIsTyping] = useState(false);
  const { config, aiParams } = useApi();

  useEffect(() => {
    localStorage.setItem('nexus_chat_history', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = async (content: string) => {
    let finalContent = content.trim();
    if (!finalContent) {
      finalContent = aiParams.emptyMessageTemplate || '---';
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: finalContent,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // Format history for Gemini
      const history = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
        parts: [{ text: msg.content }]
      }));

      // Prepend "New Chat" marker if history is empty
      let finalMessage = finalContent;
      if (messages.length === 0 && aiParams.newChatTemplate) {
        finalMessage = aiParams.newChatTemplate + '\n' + finalContent;
      }

      const { content: assistantContent, thinking } = await sendMessageToGemini(finalMessage, history, aiParams);

      const assistantMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: assistantContent,
        thinking: thinking,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Failed to send message:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const continueMessage = async () => {
    if (messages.length === 0) return;
    
    const lastMsg = messages[messages.length - 1];
    const continuePrompt = aiParams.continueTemplate.replace('{{lastChatMessage}}', lastMsg.content);
    
    setIsTyping(true);
    
    try {
      // Format history for Gemini
      const history = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
        parts: [{ text: msg.content }]
      }));

      const { content: assistantContent, thinking } = await sendMessageToGemini(continuePrompt, history, aiParams);

      const assistantMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: assistantContent,
        thinking: thinking,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Continue message failed:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const aiHelpReply = async () => {
    setIsTyping(true);
    
    // Replace variables in aiHelpPrompt
    let prompt = aiParams.aiHelpPrompt
      .replace(/\{\{user\}\}/g, '用户')
      .replace(/\{\{char\}\}/g, aiParams.charName);

    try {
      // Format history for Gemini
      const history = messages.map(msg => ({
        role: msg.role === 'user' ? 'user' as const : 'assistant' as const,
        parts: [{ text: msg.content }]
      }));

      const { content: assistantContent, thinking } = await sendMessageToGemini(prompt, history, aiParams);

      const assistantMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: assistantContent,
        thinking: thinking,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      console.error('AI Help Reply failed:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const clearHistory = () => {
    setMessages([]);
  };

  return (
    <ChatContext.Provider value={{ 
      messages, setMessages, isTyping, 
      sendMessage, continueMessage, aiHelpReply, clearHistory 
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
