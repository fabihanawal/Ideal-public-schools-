
import React, { useState, useRef, useEffect } from 'react';
import { askGemini } from '../services/gemini';
import { AIAssistantConfig } from '../types';

interface Message {
  text: string;
  isBot: boolean;
}

interface AIAssistantProps {
  config: AIAssistantConfig;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ config }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { text: config.welcomeMessage, isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync initial message if config changes
  useEffect(() => {
    if (messages.length === 1 && messages[0].isBot) {
      setMessages([{ text: config.welcomeMessage, isBot: true }]);
    }
  }, [config.welcomeMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setIsTyping(true);

    const botResponse = await askGemini(userMsg, config.systemInstruction);
    setMessages(prev => [...prev, { text: botResponse || "দুঃখিত, আমি উত্তরটি খুঁজে পাচ্ছি না।", isBot: true }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {isOpen ? (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col border border-emerald-100 overflow-hidden">
          <div className="bg-emerald-600 p-4 text-white flex justify-between items-center shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-400 rounded-full flex items-center justify-center font-bold">🤖</div>
              <span className="font-bold">স্কুল সহকারী (AI)</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:text-emerald-200">✕</button>
          </div>
          
          <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.isBot ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.isBot 
                    ? 'bg-white text-gray-800 rounded-tl-none shadow-sm border border-gray-100' 
                    : 'bg-emerald-600 text-white rounded-tr-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl text-xs text-gray-400 animate-pulse">টাইপ করছে...</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t bg-white">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="আপনার প্রশ্ন লিখুন..."
                className="flex-grow px-4 py-2 bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="bg-emerald-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-emerald-700 transition"
              >
                ➔
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:bg-emerald-700 transition transform hover:scale-110 flex items-center gap-3"
        >
          <span className="font-bold hidden sm:block">AI সহকারী</span>
          <span className="text-2xl">💬</span>
        </button>
      )}
    </div>
  );
};

export default AIAssistant;
