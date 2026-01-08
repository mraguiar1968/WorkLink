
import React, { useState, useMemo } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../constants';
// Added missing ChevronRight icon import
import { Search, Sparkles, UserPlus, Target, Hexagon, ShieldCheck, Zap, MessageSquare, Loader2, Info, ChevronRight } from 'lucide-react';
import { generatePersonalizedIntro } from '../services/geminiService';

interface NetworkNexusProps {
  currentUser: User | null;
}

const NetworkNexus: React.FC<NetworkNexusProps> = ({ currentUser }) => {
  const [selectedNode, setSelectedNode] = useState<User | null>(null);
  const [isGeneratingIntro, setIsGeneratingIntro] = useState(false);
  const [generatedIntro, setGeneratedIntro] = useState<string | null>(null);

  const handleGenerateIntro = async () => {
    if (!selectedNode || !currentUser) return;
    setIsGeneratingIntro(true);
    try {
      const msg = await generatePersonalizedIntro(currentUser, selectedNode);
      setGeneratedIntro(msg);
    } catch (error) {
      setGeneratedIntro("Olá! Notei sinergia em nossas trajetórias e gostaria de conectar.");
    } finally {
      setIsGeneratingIntro(false);
    }
  };

  // Filtra o usuário atual da lista de sugestões e calcula posições
  const suggestions = useMemo(() => MOCK_USERS.filter(u => u.id !== currentUser?.id), [currentUser]);

  return (
    <div className="bg-white p-10 rounded-[3.5rem] shadow-premium border border-slate-100 flex flex-col h-[750px] overflow-hidden relative group/nexus">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.04),transparent)] pointer-events-none" />
      
      <div className="flex justify-between items-start mb-10 relative z-10">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            Network Nexus <span className="bg-indigo-600 text-[10px] text-white px-2 py-0.5 rounded-md animate-pulse">LIVE</span>
          </h2>
          <p className="text-sm font-semibold text-slate-500 mt-1 italic">Conexões de elite mapeadas por IA para você</p>
        </div>
        <div className="flex flex-col items-end gap-2">
           <div className="bg-indigo-50 text-indigo-600 px-5 py-2 rounded-2xl flex items-center gap-2 text-xs font-black uppercase border border-indigo-100 shadow-sm">
             <Zap size={14} className="fill-indigo-600" /> {currentUser?.influenceScore || 120} Nexus Points
           </div>
        </div>
      </div>

      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Central Core (User) */}
        <div className="relative z-20">
           <div className="w-28 h-28 bg-indigo-600 rounded-[2.5rem] shadow-2xl shadow-indigo-200 border-4 border-white flex items-center justify-center p-1 transition-transform hover:scale-105 duration-500">
              <img src={currentUser?.avatar || "https://i.pravatar.cc/150?u=me"} className="w-full h-full rounded-[2rem] object-cover" alt="Me" />
           </div>
           {/* Radar effect */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-indigo-100 rounded-full animate-ping opacity-20 pointer-events-none" />
        </div>

        {/* Orbiting Nodes */}
        {suggestions.map((user, idx) => {
          const total = suggestions.length;
          const angle = (idx * (360 / total)) - 90;
          const radius = 240;
          
          return (
            <div 
              key={user.id}
              onClick={() => {
                setSelectedNode(user);
                setGeneratedIntro(null);
              }}
              className="absolute cursor-pointer transition-all duration-700 hover:z-30 group/node"
              style={{
                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`
              }}
            >
                <div className="relative">
                   <div className={`absolute -inset-2 bg-indigo-400 blur-xl opacity-0 group-hover/node:opacity-30 transition-opacity rounded-full`} />
                   <div className={`relative z-10 p-1 bg-white rounded-2xl shadow-xl border-2 transition-all duration-300 ${selectedNode?.id === user.id ? 'border-indigo-600 scale-125' : 'border-slate-100 group-hover/node:border-indigo-200'}`}>
                      <img 
                        src={user.avatar} 
                        className="w-16 h-16 rounded-xl object-cover" 
                        alt={user.name}
                      />
                      {/* Match Score Badge */}
                      <div className="absolute -bottom-2 -right-2 bg-slate-900 text-white text-[8px] font-black px-1.5 py-0.5 rounded-md border border-slate-700 shadow-lg">
                        {Math.floor(Math.random() * 20) + 80}%
                      </div>
                   </div>
                   
                   {/* Connection Line to Center */}
                   <div className="absolute top-1/2 left-1/2 w-[240px] h-[2px] bg-gradient-to-r from-indigo-100 to-transparent origin-left -translate-y-1/2 -z-10 opacity-40 group-hover/node:opacity-100 group-hover/node:from-indigo-300 transition-all" 
                        style={{ transform: `rotate(${angle + 180}deg)` }} />
                </div>
            </div>
          );
        })}

        {/* Info Overlay (Lateral Panel) */}
        {selectedNode && (
          <div className="absolute right-0 top-0 bottom-0 w-80 glass border-l border-slate-200/50 p-8 flex flex-col animate-in slide-in-from-right duration-500 shadow-2xl z-40 overflow-y-auto custom-scrollbar">
             <div className="flex justify-between items-center mb-6">
                <div className="bg-indigo-50 p-2 rounded-xl text-indigo-600"><Target size={18} /></div>
                <button onClick={() => setSelectedNode(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                   <Search size={18} className="text-slate-400 rotate-45" />
                </button>
             </div>

             <div className="text-center space-y-4">
                <div className="relative inline-block">
                  <img src={selectedNode.avatar} className="w-24 h-24 rounded-3xl mx-auto shadow-2xl border-4 border-white" alt={selectedNode.name} />
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-xl shadow-lg border-2 border-white">
                    <ShieldCheck size={14} />
                  </div>
                </div>
                <div>
                   <h3 className="text-xl font-black text-slate-900 leading-tight">{selectedNode.name}</h3>
                   <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mt-1">{selectedNode.role}</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-1.5 pt-2">
                   {selectedNode.skills.slice(0, 3).map(skill => (
                     <div key={skill} className="bg-slate-50 text-slate-600 px-3 py-1 rounded-lg text-[9px] font-black border border-slate-100 flex items-center gap-1">
                        <Hexagon size={8} className="fill-indigo-200 text-indigo-400" /> {skill}
                     </div>
                   ))}
                </div>
             </div>

             <div className="mt-10 flex-1 space-y-6">
                <div className="bg-indigo-50/50 p-6 rounded-[2rem] border border-indigo-100 relative group/ai">
                   <div className="absolute -top-3 left-6 px-3 py-1 bg-white border border-indigo-100 rounded-full flex items-center gap-2 shadow-sm">
                      <Sparkles size={10} className="text-indigo-600 animate-pulse" />
                      <span className="text-[8px] font-black text-indigo-600 uppercase tracking-widest">IA Connection Intro</span>
                   </div>
                   
                   {isGeneratingIntro ? (
                     <div className="flex flex-col items-center gap-3 py-4 text-indigo-400">
                        <Loader2 size={24} className="animate-spin" />
                        <span className="text-[10px] font-black uppercase">Mapeando Sinergias...</span>
                     </div>
                   ) : generatedIntro ? (
                     <div className="space-y-4 animate-in fade-in zoom-in-95">
                        <p className="text-[11px] font-bold text-slate-700 leading-relaxed italic">
                          "{generatedIntro}"
                        </p>
                        <button className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 transition-colors">
                          <MessageSquare size={12} />
                          <span className="text-[10px] font-black uppercase">Copiar Mensagem</span>
                        </button>
                     </div>
                   ) : (
                     <div className="py-2 space-y-4">
                        <p className="text-[10px] text-slate-500 font-medium text-center italic">Deixe nossa IA criar a introdução perfeita baseada nos perfis de ambos.</p>
                        <button 
                          onClick={handleGenerateIntro}
                          className="w-full py-3 bg-white text-indigo-600 text-[10px] font-black uppercase rounded-xl border border-indigo-200 hover:border-indigo-400 hover:shadow-md transition-all active:scale-95"
                        >
                          Gerar Convite Estratégico
                        </button>
                     </div>
                   )}
                </div>
             </div>

             <button className="w-full mt-8 py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3 hover:bg-indigo-700 active:scale-95 transition-all">
                <UserPlus size={20} /> Conectar ao Nexus
             </button>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between mt-auto rounded-b-[3.5rem]">
         <div className="flex gap-6">
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full shadow-lg shadow-indigo-200"></div> Você
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-lg shadow-emerald-200"></div> Verificado
            </div>
         </div>
         <button className="flex items-center gap-2 text-indigo-600 font-black text-xs hover:underline group">
            Ver Todos no Nexus <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
         </button>
      </div>
    </div>
  );
};

export default NetworkNexus;
