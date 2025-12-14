import React, { useState } from 'react';
import { Sparkles, Send } from 'lucide-react';
import { getStudyTip } from '../services/gemini';

export const AIChat: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const tip = await getStudyTip(input);
    setResponse(tip);
    setLoading(false);
    setInput('');
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl p-6 border border-slate-700 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4 text-indigo-400">
        <Sparkles className="w-5 h-5" />
        <h3 className="font-semibold text-white">AI Study Assistant</h3>
      </div>
      
      <div className="flex-1 bg-slate-900/50 rounded-xl p-4 mb-4 overflow-y-auto min-h-[150px] border border-slate-800">
        {!response && !loading && (
          <p className="text-slate-500 text-sm italic">
            Ask for study tips, scheduling advice, or motivation...
          </p>
        )}
        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-sm">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce delay-200" />
            Thinking...
          </div>
        )}
        {response && (
          <p className="text-slate-200 text-sm leading-relaxed animate-fade-in">
            {response}
          </p>
        )}
      </div>

      <div className="flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="e.g. How to study for Calculus?"
          className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
        />
        <button 
          onClick={handleAsk}
          disabled={loading || !input.trim()}
          className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
