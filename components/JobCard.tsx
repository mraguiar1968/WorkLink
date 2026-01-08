
import React, { useState } from 'react';
import { Job } from '../types';
import { summarizeJobDescription } from '../services/geminiService';
import { 
  MapPin, 
  DollarSign, 
  Eye, 
  Sparkles, 
  Users, 
  Flame, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Mic, 
  Share2, 
  Linkedin, 
  Twitter, 
  Link as LinkIcon, 
  X, 
  Check, 
  Trophy, 
  Rocket, 
  Loader2,
  Zap,
  Medal,
  Send
} from 'lucide-react';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
  isSaved?: boolean;
  onToggleSave?: (jobId: string) => void;
  onSimulate?: (job: Job) => void;
  onFindSimilar?: (job: Job) => void;
  onShowMap?: (job: Job) => void;
  isFindingSimilar?: boolean;
}

const Tooltip: React.FC<{ text: string; children: React.ReactNode }> = ({ text, children }) => (
  <div className="relative group/tooltip flex items-center justify-center">
    {children}
    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-1.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover/tooltip:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-[70] shadow-xl border border-slate-700 translate-y-2 group-hover/tooltip:translate-y-0">
      {text}
      <span className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-slate-900" />
    </span>
  </div>
);

const JobCard: React.FC<JobCardProps> = ({ 
  job, 
  onClick, 
  isSaved, 
  onToggleSave, 
  onSimulate, 
  onFindSimilar, 
  onShowMap,
  isFindingSimilar 
}) => {
  const [isAnimateSave, setIsAnimateSave] = useState(false);
  const [isApplied, setIsApplied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  
  const handleToggleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleSave) {
      onToggleSave(job.id);
      setIsAnimateSave(true);
      setTimeout(() => setIsAnimateSave(false), 1000);
    }
  };

  const handleSimulate = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSimulate) onSimulate(job);
  };

  const handleFindSimilar = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onFindSimilar) onFindSimilar(job);
  };

  const handleShowMap = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onShowMap) onShowMap(job);
  };

  const handleApply = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsApplied(true);
    onClick(job);
    setTimeout(() => setIsApplied(false), 3000);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowShareModal(true);
  };

  const handleSummarize = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (summary || isSummarizing) return;
    setIsSummarizing(true);
    try {
      const result = await summarizeJobDescription(job.description);
      if (result) setSummary(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSummarizing(false);
    }
  };

  const copyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/vaga/${job.id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatSalary = (salary: string) => {
    if (!salary) return 'A combinar';
    return salary.includes('R$') ? salary : `R$ ${salary}`;
  };

  return (
    <div 
      onClick={() => onClick(job)}
      className={`bg-white p-5 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-sm border cursor-pointer group flex flex-col gap-5 sm:gap-6 relative overflow-visible transition-all duration-500 hover:-translate-y-1.5 ${
        job.isSponsored 
          ? 'border-amber-400 bg-gradient-to-br from-white to-amber-50/10 ring-2 ring-amber-100/50 shadow-[0_25px_50px_-15px_rgba(245,158,11,0.15)] hover:shadow-[0_35px_70px_-15px_rgba(245,158,11,0.25)]' 
          : 'border-slate-100 hover:border-indigo-200 hover:shadow-floating hover:shadow-indigo-500/10'
      }`}
    >
      {job.isSponsored && (
        <div className="absolute -top-4 -right-2 sm:-right-4 z-30 pointer-events-none">
          <div className="bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-white px-4 sm:px-6 py-2 rounded-2xl shadow-[0_10px_25px_-5px_rgba(245,158,11,0.6)] border-2 border-white flex items-center gap-2 transform rotate-2 group-hover:rotate-0 transition-transform duration-500">
            <Trophy size={16} className="fill-white animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-widest whitespace-nowrap">Oportunidade Premium</span>
          </div>
        </div>
      )}

      {job.matchScore !== undefined && (
        <div className="absolute -top-3 -left-3 z-30 bg-indigo-600 text-white text-[10px] font-black px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 border-2 border-white">
          <Sparkles size={12} className="animate-pulse" />
          {job.matchScore}% COMPATÍVEL
        </div>
      )}

      {showShareModal && (
        <div 
          className="absolute inset-0 z-[150] bg-white/95 backdrop-blur-xl rounded-[2.5rem] flex flex-col items-center justify-center p-6 animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={() => setShowShareModal(false)}
            className="absolute top-6 right-6 p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-all active:scale-90"
          >
            <X size={24} className="text-slate-500" />
          </button>
          
          <div className="w-16 h-16 bg-indigo-50 rounded-3xl flex items-center justify-center mb-4 text-indigo-600">
            <Share2 size={32} />
          </div>
          <h4 className="text-xl font-black text-slate-900 mb-2">Compartilhar Vaga</h4>
          <p className="text-sm font-medium text-slate-400 mb-8 text-center max-w-[240px]">Envie esta oportunidade para sua rede ou amigos.</p>
          
          <div className="grid grid-cols-2 sm:flex sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto px-4">
            <button className="flex flex-col items-center gap-2 group/icon py-4 sm:py-0">
              <div className="w-14 h-14 bg-[#0077b5] text-white rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover/icon:scale-110 active:scale-95"><Linkedin size={24} /></div>
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">LinkedIn</span>
            </button>
            <button className="flex flex-col items-center gap-2 group/icon py-4 sm:py-0">
              <div className="w-14 h-14 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover/icon:scale-110 active:scale-95"><Send size={24} /></div>
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">WhatsApp</span>
            </button>
            <button className="flex flex-col items-center gap-2 group/icon py-4 sm:py-0">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover/icon:scale-110 active:scale-95"><Twitter size={24} /></div>
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">X / Twitter</span>
            </button>
            <button onClick={copyLink} className="flex flex-col items-center gap-2 group/icon py-4 sm:py-0">
              <div className={`w-14 h-14 ${copied ? 'bg-emerald-500' : 'bg-slate-100 border border-slate-200'} ${copied ? 'text-white' : 'text-slate-600'} rounded-2xl flex items-center justify-center shadow-lg transition-all group-hover/icon:scale-110 active:scale-95`}>
                {copied ? <Check size={24} /> : <LinkIcon size={24} />}
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest ${copied ? 'text-emerald-600' : 'text-slate-500'}`}>
                {copied ? 'Copiado!' : 'Link'}
              </span>
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex items-center lg:flex-col gap-4 shrink-0 w-full lg:w-auto relative">
          <div className="relative">
             {job.isSponsored && (
               <>
                <div className="absolute -inset-2 bg-amber-400/20 rounded-[1.8rem] blur-xl animate-pulse" />
                <div className="absolute -top-2 -left-2 z-20 bg-white p-1 rounded-full shadow-md border border-amber-100">
                  <Medal size={16} className="text-amber-500 fill-amber-50" />
                </div>
               </>
             )}
             <img 
               src={job.logo} 
               alt={job.company} 
               className={`w-16 h-16 sm:w-24 sm:h-24 rounded-[1.4rem] sm:rounded-[2rem] object-cover shadow-premium border-2 relative z-10 transition-transform duration-500 group-hover:scale-105 ${job.isSponsored ? 'border-amber-300' : 'border-white'}`}
             />
          </div>
          
          <div className="flex-1 lg:hidden min-w-0">
             <h3 className={`text-lg sm:text-xl font-black tracking-tight leading-tight line-clamp-2 group-hover:text-indigo-600 transition-colors ${job.isSponsored ? 'text-amber-950' : 'text-slate-900'}`}>
               {job.title}
             </h3>
             <div className="flex items-center gap-2 mt-1">
                <p className={`text-xs sm:text-sm font-bold truncate ${job.isSponsored ? 'text-amber-700' : 'text-indigo-600'}`}>
                  {job.company}
                </p>
                {job.isHot && (
                   <span className="flex items-center gap-0.5 bg-orange-100 text-orange-600 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase">
                     <Flame size={8} fill="currentColor" /> EM ALTA
                   </span>
                )}
             </div>
          </div>

          <Tooltip text={isSaved ? "Remover dos Salvos" : "Salvar Vaga"}>
            <button 
              onClick={handleToggleSave}
              className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border transition-all active:scale-90 flex items-center justify-center shadow-sm ${
                isSaved 
                  ? 'bg-amber-100 border-amber-200 text-amber-600' 
                  : 'bg-slate-50 border-slate-100 text-slate-300 hover:text-amber-500 hover:bg-white hover:border-amber-200'
              }`}
            >
              {isAnimateSave ? <Check size={18} className="sm:w-[20px] sm:h-[20px] animate-in zoom-in" /> : <Star size={18} className="sm:w-[20px] sm:h-[20px]" fill={isSaved ? "currentColor" : "none"} />}
            </button>
          </Tooltip>
        </div>

        <div className="flex-1 space-y-5 sm:space-y-6 w-full min-w-0">
          <div className="hidden lg:block">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h3 className={`text-2xl xl:text-3xl font-black tracking-tight leading-tight group-hover:text-indigo-600 transition-colors ${job.isSponsored ? 'text-amber-950' : 'text-slate-900'}`}>
                  {job.title}
                </h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className={`text-lg font-bold ${job.isSponsored ? 'text-amber-700' : 'text-indigo-600'}`}>
                    {job.company}
                  </span>
                  <span className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest bg-slate-100 px-2 py-1 rounded-md">
                    {job.type}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 bg-slate-50/80 p-3 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all min-w-0">
              <MapPin size={14} className="text-slate-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-600 truncate">{job.location}</span>
            </div>
            
            <div className={`flex items-center gap-2.5 p-3 rounded-2xl border transition-all hover:shadow-sm min-w-0 ${
              job.isSponsored ? 'bg-amber-50/50 border-amber-200 shadow-[0_4px_10px_-5px_rgba(245,158,11,0.2)]' : 'bg-indigo-50/50 border-indigo-100'
            }`}>
              <DollarSign size={14} className={`shrink-0 ${job.isSponsored ? 'text-amber-600' : 'text-indigo-500'}`} />
              <span className={`text-xs sm:text-sm font-black truncate ${job.isSponsored ? 'text-amber-800' : 'text-indigo-800'}`}>
                {formatSalary(job.salary)}
              </span>
            </div>

            <div className="flex items-center gap-2.5 bg-slate-50/80 p-3 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all min-w-0">
              <Eye size={14} className="text-slate-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-600 truncate">{job.viewsCount?.toLocaleString() || 0} acessos</span>
            </div>

            <div className="flex items-center gap-2.5 bg-slate-50/80 p-3 rounded-2xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all min-w-0">
              <Users size={14} className="text-slate-400 shrink-0" />
              <span className="text-[11px] font-bold text-slate-600 truncate">{job.applicantsCount || 0} candidatos</span>
            </div>
          </div>

          <div className={`p-4 sm:p-5 rounded-[1.8rem] border transition-all duration-500 ${summary ? 'bg-indigo-50/40 border-indigo-100 shadow-sm' : 'bg-slate-50/50 border-slate-100'}`}>
             <div className="flex justify-between items-center mb-3">
               <div className="flex items-center gap-2">
                 <Zap size={14} className={summary ? 'text-indigo-600' : 'text-slate-400'} />
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Destaques da Vaga</span>
               </div>
               {!summary && (
                 <button 
                  onClick={handleSummarize}
                  disabled={isSummarizing}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-indigo-600 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 transition-all active:scale-95 disabled:opacity-50 group/ia-btn"
                 >
                   {isSummarizing ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} className="group-hover/ia-btn:animate-pulse" />}
                   <span className="text-[10px] font-black uppercase whitespace-nowrap">{isSummarizing ? 'Processando...' : 'Resumir com IA'}</span>
                 </button>
               )}
               {summary && (
                 <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest bg-white px-2 py-1 rounded-md border border-indigo-100">Visão da IA</span>
               )}
             </div>
             <p className={`text-xs sm:text-sm font-medium leading-relaxed transition-all duration-500 ${summary ? 'text-indigo-950' : 'text-slate-600 line-clamp-3'}`}>
               {summary || job.description}
             </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {job.skills.slice(0, 6).map(skill => (
              <span key={skill} className="px-3 py-1.5 bg-white text-slate-500 text-[10px] font-black rounded-xl uppercase tracking-widest border border-slate-100 hover:border-indigo-200 hover:text-indigo-600 transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 sm:pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex gap-2">
            <Tooltip text="Compartilhar">
              <button 
                onClick={handleShare}
                className="p-3 sm:p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-slate-100 active:scale-90"
              >
                <Share2 size={20} className="sm:w-[22px] sm:h-[22px]" />
              </button>
            </Tooltip>
            
            <Tooltip text="Ver no Mapa">
              <button 
                onClick={handleShowMap}
                className="p-3 sm:p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all border border-indigo-100 active:scale-90"
              >
                <MapPin size={20} className="sm:w-[22px] sm:h-[22px]" />
              </button>
            </Tooltip>
            
            <Tooltip text="Treinar Entrevista">
              <button 
                onClick={handleSimulate}
                className="p-3 sm:p-4 bg-emerald-50 text-emerald-600 rounded-2xl hover:bg-emerald-100 transition-all border border-emerald-100 active:scale-90"
              >
                <Mic size={20} className="sm:w-[22px] sm:h-[22px]" />
              </button>
            </Tooltip>
          </div>
          
          <Tooltip text="Vagas Similares">
            <button 
              onClick={handleFindSimilar}
              disabled={isFindingSimilar}
              className="p-3 sm:p-4 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all disabled:opacity-50 active:scale-90 flex items-center justify-center gap-2 px-5"
            >
              {isFindingSimilar ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
              <span className="hidden sm:inline">Similares</span>
            </button>
          </Tooltip>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={handleApply}
            className={`w-full sm:w-auto flex items-center justify-center gap-4 px-10 sm:px-14 py-4 sm:py-5 rounded-[1.8rem] font-black text-sm uppercase tracking-[0.1em] transition-all shadow-xl active:scale-95 group/apply relative overflow-hidden ${
              isApplied 
                ? 'bg-emerald-500 text-white shadow-emerald-200 ring-4 ring-emerald-100' 
                : 'bg-gradient-to-r from-indigo-600 to-indigo-800 text-white hover:from-indigo-700 hover:to-indigo-900 shadow-indigo-200 hover:shadow-indigo-500/50 hover:scale-[1.03]'
            }`}
          >
            <div className="relative shrink-0">
              {isApplied ? (
                <CheckCircle2 size={20} className="animate-in zoom-in" />
              ) : (
                <Rocket size={20} className="transition-transform group-hover/apply:-translate-y-1 group-hover/apply:translate-x-1" />
              )}
            </div>
            <span className="whitespace-nowrap">{isApplied ? 'Inscrito!' : 'Candidatar-me'}</span>
          </button>
          
          <button 
            className="hidden lg:flex items-center justify-center p-5 bg-slate-100 text-slate-400 rounded-2xl hover:bg-slate-200 hover:text-slate-600 transition-all active:scale-90"
            onClick={(e) => {
              e.stopPropagation();
              onClick(job);
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
