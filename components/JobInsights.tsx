
import React, { useState } from 'react';
import { Job, User } from '../types';
import { analyzeCompanyCulture, predictCareerPath, generateJobDayVideo, generateSkillGapPlan } from '../services/geminiService';
import { 
  Zap, TrendingUp, ShieldCheck, AlertTriangle, 
  Calendar, Video, Sparkles, Loader2, Play, 
  Target, GraduationCap, ChevronRight, Info, Lock, Crown
} from 'lucide-react';

interface JobInsightsProps {
  job: Job;
  user: User;
  onShowPricing: () => void;
}

const PremiumLock: React.FC<{ tier: 'Gold' | 'Platinum', onClick: () => void }> = ({ tier, onClick }) => (
  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/60 backdrop-blur-md rounded-[2.5rem] p-8 text-center border-2 border-dashed border-slate-200">
    <div className={`p-4 rounded-3xl mb-4 ${tier === 'Platinum' ? 'bg-slate-900 text-indigo-400' : 'bg-amber-100 text-amber-600'}`}>
      {tier === 'Platinum' ? <Crown size={32} /> : <Zap size={32} />}
    </div>
    <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-2">Recurso {tier}</h5>
    <p className="text-[10px] font-bold text-slate-500 mb-6 max-w-[200px]">Faça o upgrade para desbloquear esta visão estratégica com IA.</p>
    <button 
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all hover:scale-105 active:scale-95 ${tier === 'Platinum' ? 'bg-indigo-600 text-white' : 'bg-amber-500 text-white'}`}
    >
      Desbloquear Agora
    </button>
  </div>
);

const JobInsights: React.FC<JobInsightsProps> = ({ job, user, onShowPricing }) => {
  const [culture, setCulture] = useState<any>(null);
  const [path, setPath] = useState<any[]>([]);
  const [gapPlan, setGapPlan] = useState<any[]>([]);
  const [dayVideo, setDayVideo] = useState<string | null>(null);
  const [loading, setLoading] = useState<Record<string, boolean>>({});

  const isGold = user.tier === 'Gold' || user.tier === 'Platinum';
  const isPlatinum = user.tier === 'Platinum';

  const fetchData = async (type: string, fn: () => Promise<any>) => {
    setLoading(prev => ({ ...prev, [type]: true }));
    try {
      const res = await fn();
      if (type === 'culture') setCulture(res);
      if (type === 'path') setPath(res);
      if (type === 'video') setDayVideo(res);
      if (type === 'gap') setGapPlan(res);
    } finally {
      setLoading(prev => ({ ...prev, [type]: false }));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Vibe Check & Culture - GOLD REQUIRED */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-premium relative overflow-hidden">
        {!isGold && <PremiumLock tier="Gold" onClick={onShowPricing} />}
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-black text-slate-900 flex items-center gap-3">
            <Zap className="text-amber-500 fill-amber-500" /> Vibe Check IA
          </h4>
          {isGold && !culture && !loading.culture && (
            <button onClick={() => fetchData('culture', () => analyzeCompanyCulture(job.description))} className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl">Analisar DNA</button>
          )}
        </div>

        {loading.culture ? (
          <div className="flex items-center gap-3 py-4 text-slate-400"><Loader2 className="animate-spin" /> <span className="text-xs font-bold uppercase">Lendo as entrelinhas...</span></div>
        ) : culture ? (
          <div className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-amber-50 flex items-center justify-center border-2 border-amber-100">
                <span className="text-2xl font-black text-amber-600">{culture.vibeScore}%</span>
              </div>
              <div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Cultura Detectada</p>
                <h5 className="text-xl font-black text-slate-900">{culture.cultureType}</h5>
              </div>
            </div>
          </div>
        ) : <p className="text-xs text-slate-400 font-medium italic">Clique para descobrir se o "clima" da empresa combina com você.</p>}
      </div>

      {/* Career Path Predictor - PLATINUM REQUIRED */}
      <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 text-white shadow-2xl overflow-hidden relative">
        {!isPlatinum && <PremiumLock tier="Platinum" onClick={onShowPricing} />}
        <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none"><TrendingUp size={120} /></div>
        <div className="flex justify-between items-center mb-8 relative z-10">
          <h4 className="text-lg font-black flex items-center gap-3"><Sparkles className="text-indigo-400" /> Career Path 5Y</h4>
          {isPlatinum && !path.length && !loading.path && (
            <button onClick={() => fetchData('path', () => predictCareerPath(job.title, user.role))} className="text-[10px] font-black uppercase text-indigo-400 bg-white/10 px-4 py-2 rounded-xl">Projetar Futuro</button>
          )}
        </div>

        {loading.path ? (
          <div className="flex items-center gap-3 py-4 text-indigo-400"><Loader2 className="animate-spin" /> <span className="text-xs font-bold uppercase">Calculando trajetória...</span></div>
        ) : path.length > 0 ? (
          <div className="space-y-6 relative z-10">
            {path.map((step, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-black text-xs">{step.year}</div>
                  {i < path.length - 1 && <div className="w-0.5 h-12 bg-indigo-600/30" />}
                </div>
                <div className="flex-1 pb-4">
                  <h5 className="font-black text-indigo-400">{step.role}</h5>
                  <p className="text-[10px] font-black text-emerald-400 uppercase">{step.expectedSalary}</p>
                </div>
              </div>
            ))}
          </div>
        ) : <p className="text-xs text-slate-500 font-medium italic">Veja onde você pode chegar se aceitar este desafio.</p>}
      </div>

      {/* Day in the Life Video - PLATINUM REQUIRED */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-premium relative overflow-hidden">
        {!isPlatinum && <PremiumLock tier="Platinum" onClick={onShowPricing} />}
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-black text-slate-900 flex items-center gap-3"><Video className="text-indigo-600" /> Day in the Life</h4>
          {isPlatinum && !dayVideo && !loading.video && (
            <button onClick={() => fetchData('video', () => generateJobDayVideo(job.title, job.company))} className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl">Gerar Preview</button>
          )}
        </div>

        <div className="aspect-video bg-slate-100 rounded-[2rem] overflow-hidden relative flex items-center justify-center">
          {loading.video ? (
            <div className="text-center space-y-3">
              <Loader2 className="animate-spin mx-auto text-indigo-600" size={32} />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Renderizando sua rotina...</p>
            </div>
          ) : dayVideo ? (
            <video src={dayVideo} controls className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 text-slate-300"><Play size={24} /></div>
              <p className="text-xs text-slate-500 font-medium">Preview cinematográfico gerado pela Veo 3.1.</p>
            </div>
          )}
        </div>
      </div>

      {/* Bridge the Gap Plan - PLATINUM REQUIRED */}
      <div className="bg-indigo-50 p-8 rounded-[2.5rem] border border-indigo-100 relative overflow-hidden">
        {!isPlatinum && <PremiumLock tier="Platinum" onClick={onShowPricing} />}
        <div className="flex justify-between items-center mb-6">
          <h4 className="text-lg font-black text-indigo-900 flex items-center gap-3"><GraduationCap className="text-indigo-600" /> Bridge the Gap</h4>
          {isPlatinum && !gapPlan.length && !loading.gap && (
            <button onClick={() => fetchData('gap', () => generateSkillGapPlan(user.skills, job.skills))} className="text-[10px] font-black uppercase text-indigo-600 bg-white px-4 py-2 rounded-xl shadow-sm">Criar Plano</button>
          )}
        </div>

        {loading.gap ? (
          <div className="flex items-center gap-3 py-4 text-indigo-400"><Loader2 className="animate-spin" /> <span className="text-xs font-bold uppercase">Mapeando conhecimentos...</span></div>
        ) : gapPlan.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gapPlan.map(w => (
              <div key={w.week} className="bg-white p-5 rounded-2xl border border-indigo-100">
                <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Semana {w.week}</span>
                <h5 className="text-sm font-black text-indigo-900 mt-1">{w.focus}</h5>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-2xl text-indigo-600"><Info size={20} /></div>
            <p className="text-xs text-indigo-800/60 font-medium leading-relaxed">Não tem todos os requisitos? Nossa IA cria um plano de estudos focado no que falta.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobInsights;
