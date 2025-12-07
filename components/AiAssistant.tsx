import React, { useState } from 'react';
import { X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { generateGeminiResponse } from '../services/geminiService';

interface AiAssistantProps {
  onClose: () => void;
  isOffline: boolean;
}

interface Message {
  role: 'user' | 'ai';
  content: string;
}

const AiAssistant: React.FC<AiAssistantProps> = ({ onClose, isOffline }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Hello! I am your Gym Management Assistant. I can help with retention strategies, drafting dunning messages, or explaining compliance rules. How can I help you today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isOffline) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    // Simulated Context from the app state
    const appContext = `
      You are an assistant for Gymix. 
      Current data: 
      - Active Members: 1245
      - High Churn Risk Members: 48
      - Monthly Revenue: ₹12.4 Lakhs
      - Compliance: GST Filed, PF Overdue for Oct.
      - User Role: Admin
    `;

    const aiResponse = await generateGeminiResponse(userMsg, appContext);

    setIsLoading(false);
    setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-indigo-600 text-white">
        <div className="flex items-center gap-2">
          <Bot size={20} />
          <h2 className="font-semibold">AI Assistant</h2>
        </div>
        <button onClick={onClose} className="hover:bg-indigo-700 p-1 rounded transition-colors">
          <X size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[85%] p-3 rounded-lg text-sm shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-none'
              }`}
            >
              {msg.role === 'ai' && <Sparkles size={14} className="text-indigo-500 mb-1" />}
              <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white p-3 rounded-lg border border-slate-200 flex items-center gap-2">
                <Loader2 className="animate-spin text-indigo-600" size={16} />
                <span className="text-xs text-slate-500">Thinking...</span>
             </div>
          </div>
        )}
        {isOffline && (
           <div className="flex justify-center my-4">
             <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full border border-amber-200">
               AI features are unavailable in Offline Mode
             </span>
           </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-200 bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isOffline || isLoading}
            placeholder={isOffline ? "Go online to chat with AI" : "Ask about retention, GST, or draft an email..."}
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400"
          />
          <button 
            onClick={handleSend}
            disabled={isOffline || isLoading || !input.trim()}
            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          AI generated responses may vary. Check compliance data manually.
        </p>
      </div>
    </div>
  );
};

export default AiAssistant;