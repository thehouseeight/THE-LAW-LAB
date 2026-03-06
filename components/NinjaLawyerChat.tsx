import React, { useState, useRef, useEffect } from 'react';
import { streamLegalAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Bot, User, StopCircle, RefreshCw } from 'lucide-react';

const NinjaLawyerChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Identity verified. I am Ninja AI. My protocols are initialized for automated lawsuits, multidisciplinary legal analysis, and global compliance checks. How may I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsStreaming(true);

    try {
      // Prepare history for Gemini
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const stream = await streamLegalAdvice(history, userMsg.text);
      
      const botMsgId = (Date.now() + 1).toString();
      let fullText = "";

      // Add placeholder for bot message
      setMessages(prev => [...prev, {
        id: botMsgId,
        role: 'model',
        text: '',
        timestamp: new Date(),
        isStreaming: true
      }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        
        setMessages(prev => prev.map(msg => 
          msg.id === botMsgId 
            ? { ...msg, text: fullText } 
            : msg
        ));
      }

      // Finish streaming
      setMessages(prev => prev.map(msg => 
        msg.id === botMsgId 
          ? { ...msg, isStreaming: false } 
          : msg
      ));

    } catch (error) {
      console.error("Chat Error", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "CRITICAL ERROR: Connection to Legal Neural Net interrupted. Please retry.",
        timestamp: new Date()
      }]);
    } finally {
      setIsStreaming(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-law-card border border-slate-700 rounded-lg shadow-2xl overflow-hidden">
      {/* Chat Header */}
      <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-law-accent/10 flex items-center justify-center border border-law-accent/50">
                <Bot className="text-law-accent" />
            </div>
            <div>
                <h2 className="text-white font-bold tracking-wide">NINJA AI LAWYER</h2>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-xs text-slate-400 font-mono">SYSTEM ONLINE</span>
                </div>
            </div>
        </div>
        <button 
            onClick={() => setMessages([messages[0]])}
            className="text-xs text-slate-500 hover:text-white flex items-center gap-1 transition-colors"
        >
            <RefreshCw size={14} /> RESET
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-slate-700' : 'bg-law-accent'}`}>
                {msg.role === 'user' ? <User size={16} className="text-slate-300" /> : <Bot size={16} className="text-law-dark" />}
              </div>
              
              <div className={`p-4 rounded-lg text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-slate-700 text-white rounded-tr-none' 
                  : 'bg-slate-800/80 border border-slate-700 text-slate-200 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap">{msg.text}</div>
                {msg.isStreaming && <span className="inline-block w-2 h-4 ml-1 bg-law-accent animate-pulse"></span>}
                <div className="mt-2 text-[10px] text-slate-500 font-mono uppercase">
                  {msg.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Query the Legal Matrix..."
            disabled={isStreaming}
            className="w-full bg-black/40 border border-slate-700 rounded-lg pl-4 pr-12 py-4 text-white placeholder-slate-500 focus:border-law-accent focus:outline-none resize-none h-[80px]"
          />
          <div className="absolute right-3 bottom-3">
             <button 
                onClick={handleSend}
                disabled={!input.trim() || isStreaming}
                className="bg-law-accent hover:bg-cyan-400 text-law-dark p-2 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed"
             >
                {isStreaming ? <StopCircle size={20} className="animate-pulse" /> : <Send size={20} />}
             </button>
          </div>
        </div>
        <p className="text-[10px] text-slate-600 text-center mt-2 font-mono">
            AI-generated legal content may require human verification. Quantum Law Institute © 2025.
        </p>
      </div>
    </div>
  );
};

export default NinjaLawyerChat;