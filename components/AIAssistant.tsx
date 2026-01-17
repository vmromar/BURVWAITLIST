
import React, { useState, useRef, useEffect } from 'react';
import { getStylingAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponse = await getStylingAdvice(input);
    const aiMsg: ChatMessage = { role: 'model', text: aiResponse };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isOpen ? (
        <div className="w-80 h-[500px] bg-[#0a0f14] border border-white/20 flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden">
          <div className="bg-white p-3 flex justify-between items-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-black">BURVLAND_ASSISTANT v1.0</span>
            <button onClick={() => setIsOpen(false)} className="text-black hover:opacity-50 transition-colors">✕</button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
            {messages.length === 0 && (
              <p className="text-[10px] text-zinc-600 uppercase leading-loose text-center mt-20 tracking-widest">
                "Ready for styling input. Nothing stops us."
              </p>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-[11px] leading-relaxed border ${
                  msg.role === 'user' 
                    ? 'bg-zinc-800 border-white/10 text-white font-bold uppercase tracking-tight' 
                    : 'bg-black/40 text-blue-100 border-blue-900/50 italic'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-black/40 border border-blue-900/50 p-3 text-[9px] animate-pulse uppercase tracking-widest text-blue-500">
                  Transmitting...
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 bg-black border-t border-white/10 flex gap-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query system..."
              className="flex-1 bg-zinc-900/50 border border-white/10 p-3 text-[11px] text-white focus:outline-none focus:border-blue-500/50"
            />
            <button 
              onClick={handleSend}
              className="bg-blue-600 text-white px-4 font-black text-[10px] uppercase hover:bg-blue-500 transition-colors"
            >
              RUN
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-white text-black w-14 h-14 rounded-none flex items-center justify-center shadow-2xl hover:bg-blue-400 transition-all group border border-black"
        >
          <span className="text-[10px] font-black italic">BURV</span>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
