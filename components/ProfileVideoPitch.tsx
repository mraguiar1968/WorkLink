
import React, { useState } from 'react';
import { Video, Sparkles, Loader2, Play, UserCircle, Rocket } from 'lucide-react';
import { generateProfileVideo } from '../services/geminiService';

interface ProfileVideoPitchProps {
  userName: string;
  userBio: string;
}

const ProfileVideoPitch: React.FC<ProfileVideoPitchProps> = ({ userName, userBio }) => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreatePitch = async () => {
    setIsLoading(true);
    try {
      const url = await generateProfileVideo(userBio, userName);
      setVideoUrl(url);
    } catch (e: any) {
      // Fix: Handle mandatory API key re-selection for Veo specific errors
      if (e.message?.includes("Requested entity was not found") && typeof (window as any).aistudio !== 'undefined') {
         await (window as any).aistudio.openSelectKey();
      } else {
         alert("Erro ao processar vídeo. Por favor, verifique se sua chave de API possui faturamento ativo e tente novamente.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-10 rounded-[3.5rem] shadow-premium border border-slate-100 flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
            < Video className="text-indigo-600" /> Pitch de Vídeo com IA
          </h3>
          <p className="text-sm font-semibold text-slate-500 mt-1 italic">Destaque seu perfil com uma apresentação cinematográfica via Veo 3.1</p>
        </div>
        <div className="bg-indigo-50 text-indigo-600 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-indigo-100">
           Tecnologia Veo
        </div>
      </div>

      <div className="aspect-video bg-slate-900 rounded-[2.5rem] overflow-hidden relative flex items-center justify-center group">
        {isLoading ? (
          <div className="flex flex-col items-center gap-6 p-12 text-center">
            <div className="relative">
              <Loader2 size={60} className="text-indigo-500 animate-spin" />
              <Sparkles size={24} className="absolute -top-2 -right-2 text-amber-400 animate-pulse" />
            </div>
            <div className="space-y-2">
              <p className="text-white font-black text-lg">Direcionando sua cena...</p>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Nossa IA está renderizando seu branding em 4K</p>
            </div>
          </div>
        ) : videoUrl ? (
          <video src={videoUrl} controls autoPlay className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-8 p-12 text-center">
             <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center text-white/20">
                <UserCircle size={64} />
             </div>
             <div className="max-w-sm">
                <h4 className="text-white font-black text-xl mb-3">Sua Bio em Movimento</h4>
                <p className="text-slate-400 text-sm font-medium leading-relaxed">
                  Transformamos seu resumo profissional em um vídeo de alto impacto visual para atrair recrutadores.
                </p>
             </div>
             <button 
               onClick={handleCreatePitch}
               className="bg-indigo-600 text-white px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 shadow-xl hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all"
             >
                <Sparkles size={20} /> Gerar Apresentação com Veo 3.1
             </button>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
         <div className="flex items-center gap-3 mb-3">
            <Rocket size={16} className="text-indigo-600" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">O que será exibido</span>
         </div>
         <p className="text-xs font-bold text-slate-600 italic leading-relaxed">
            "Cenas de estúdio moderno, animações de dados e design, focadas na trajetória de {userName}."
         </p>
      </div>
    </div>
  );
};

export default ProfileVideoPitch;
