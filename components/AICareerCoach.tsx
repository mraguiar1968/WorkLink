
import React, { useState } from 'react';
import { Sparkles, Send, BrainCircuit, Lightbulb, Loader2, Bot, Zap, Crown } from 'lucide-react';
import { getCareerAdvice } from '../services/geminiService';

interface AICareerCoachProps {
  onAction: () => boolean;
  isPro?: boolean;
  tokens?: number;
}

const AICareerCoach: React.FC<AICareerCoachProps> = ({ onAction, isPro, tokens }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    if (!onAction()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const advice = await getCareerAdvice(userMsg);
      setMessages(prev => [...prev, { role: 'ai', text: advice || 'Houve um pequeno erro ao processar sua dúvida. Por favor, tente novamente.' }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Conexão interrompida. Verifique sua rede e tente novamente.' }]);
    } finally {
      setLoading(false);
    }
  };

  const isUnlimited = tokens && tokens > 100;

  return (
    <div className="bg-white p-10 rounded-[3.5rem] shadow-floating border border-slate-100 relative overflow-hidden h-full flex flex-col min-h-[600px]">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
        <Bot size={180} className="text-indigo-600" />
      </div>

      <div className="flex items-center justify-between mb-10 relative z-10">
        <div className="flex items-center gap-5">
          <div className="bg-indigo-600 p-4 rounded-3xl text-white shadow-2xl shadow-indigo-200">
            <Sparkles size={28} />
          </div>
          <div>
            <h2 className="font-extrabold text-2xl text-slate-900 tracking-tight">Mentor IA</h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Cérebro Gemini Pro</span>
            </div>
          </div>
        </div>
        <div className={`px-4 py-2 rounded-2xl flex items-center gap-2 text-xs font-black uppercase border ${
           isUnlimited ? 'bg-slate-900 text-indigo-400 border-slate-700' : 'bg-indigo-50 text-indigo-600 border-indigo-100'
        }`}>
           {isUnlimited ? <Crown size={14} /> : <Zap size={14} />}
           {isUnlimited ? 'Elite Ilimitado' : `${tokens} Créditos Restantes`}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto mb-10 space-y-8 pr-2 custom-scrollbar relative z-10">
        {messages.length === 0 && (
          <div className="text-center py-20 animate-slide-up">
            <div className="inline-block p-8 bg-indigo-50 rounded-[3rem] mb-8">
              <Lightbulb size={60} className="text-indigo-500" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-3">Como posso impulsionar sua carreira hoje?</h3>
            <p className="text-slate-500 text-sm font-semibold max-w-sm mx-auto leading-relaxed">
              Dúvidas sobre entrevistas, ajustes de currículo ou transição de carreira? Estou aqui para guiar seus próximos passos.
            </p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
            <div className={`max-w-[85%] p-6 rounded-[2.5rem] text-sm leading-relaxed font-bold shadow-sm ${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-br-none shadow-indigo-100' 
                : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-bl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 p-6 rounded-[2.5rem] rounded-bl-none flex items-center gap-3 text-slate-400 text-xs font-black uppercase tracking-widest border border-slate-100">
              <Loader2 className="animate-spin" size={18} /> Analisando contexto...
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10">
        <div className="absolute inset-0 bg-indigo-500/5 blur-2xl rounded-full" />
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Digite sua dúvida profissional aqui..."
          className="w-full pl-8 pr-16 py-6 bg-white border-2 border-slate-100 focus:border-indigo-600 rounded-[2.5rem] focus:outline-none transition-all font-bold text-slate-900 shadow-floating relative z-10"
        />
        <button 
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-indigo-600 text-white rounded-[2rem] hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-90 disabled:opacity-50 relative z-20"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
};

export default AICareerCoach;
