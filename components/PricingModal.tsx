
import React from 'react';
import { X, Check, Zap, Crown, Shield, Info, Rocket, Brain, Video, Target, Sparkles, Home } from 'lucide-react';
import { UserTier } from '../types';

interface PricingModalProps {
  onClose: () => void;
  onUpgrade: (tier: UserTier) => void;
  currentTier: UserTier;
  onGoHome?: () => void;
}

const PricingModal: React.FC<PricingModalProps> = ({ onClose, onUpgrade, currentTier, onGoHome }) => {
  const plans: { tier: UserTier; name: string; price: string; color: string; icon: React.ReactNode; features: string[]; buttonClass: string; dark?: boolean; featured?: boolean }[] = [
    {
      tier: 'Free',
      name: 'Essencial',
      price: 'R$ 0',
      color: 'bg-white border-slate-200',
      icon: <Shield className="text-slate-400" />,
      features: [
        'Busca de vagas ilimitada',
        'Mapa de oportunidades',
        '1 Resumo de vaga/dia',
        'Candidaturas padrão'
      ],
      buttonClass: 'bg-slate-100 text-slate-400 cursor-default'
    },
    {
      tier: 'Gold',
      name: 'Profissional',
      price: 'R$ 29',
      color: 'bg-white border-amber-200 shadow-xl',
      icon: <Zap className="text-amber-500 fill-amber-500" />,
      features: [
        'Acesso ao Network Nexus',
        'Vibe Check (Análise de Cultura)',
        '10 Resumos de vaga/dia',
        'Selo de Verificado Gold',
        'Prioridade em buscas'
      ],
      buttonClass: 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-100',
      featured: true
    },
    {
      tier: 'Platinum',
      name: 'Elite',
      price: 'R$ 79',
      color: 'bg-slate-900 border-indigo-500/50 shadow-2xl',
      icon: <Crown className="text-indigo-400 fill-indigo-400" />,
      features: [
        'Day in the Life (Vídeo Veo)',
        'Plano de Carreira de 5 anos',
        'Plano de Estudo Personalizado',
        'Simulador de Entrevista Ilimitado',
        'Vídeo Pitch Profissional com IA',
        'Mentor de Carreira IA Ilimitado'
      ],
      buttonClass: 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:scale-105 text-white',
      dark: true
    }
  ];

  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-slate-900/95 backdrop-blur-2xl overflow-y-auto">
      <div className="w-full max-w-6xl animate-in zoom-in-95 duration-500 my-auto">
        <div className="flex justify-between items-center mb-12">
           <div className="text-white">
              <h2 className="text-5xl font-black tracking-tighter">Alcance seu <span className="text-indigo-400">Próximo Nível</span></h2>
              <p className="text-slate-400 font-medium mt-3 text-lg">Tecnologia Gemini & Veo impulsionando sua evolução profissional.</p>
           </div>
           <div className="flex items-center gap-4">
             {onGoHome && (
               <button onClick={onGoHome} className="p-4 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all flex items-center gap-2" title="Voltar ao Início">
                 <Home size={24} />
                 <span className="hidden sm:inline text-xs font-black uppercase">Início</span>
               </button>
             )}
             <button onClick={onClose} className="p-4 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all">
              <X size={24} />
            </button>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div 
              key={plan.tier}
              className={`p-12 rounded-[4rem] border-4 flex flex-col relative transition-all duration-500 ${plan.color} ${plan.featured ? 'scale-105 z-10' : ''} ${currentTier === plan.tier ? 'ring-8 ring-indigo-500/20' : ''}`}
            >
              {plan.featured && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">Recomendado</div>
              )}

              <div className="mb-10 flex justify-between items-start">
                 <div className={`p-5 rounded-3xl ${plan.dark ? 'bg-white/10' : 'bg-slate-50'}`}>
                    {plan.icon}
                 </div>
                 {currentTier === plan.tier && (
                   <span className="flex items-center gap-1.5 px-4 py-2 bg-indigo-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">
                      <Sparkles size={12} /> Plano Atual
                   </span>
                 )}
              </div>

              <h3 className={`text-3xl font-black ${plan.dark ? 'text-white' : 'text-slate-900'}`}>{plan.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className={`text-5xl font-black ${plan.dark ? 'text-white' : 'text-slate-900'}`}>{plan.price}</span>
                <span className={`${plan.dark ? 'text-slate-500' : 'text-slate-400'} font-bold text-lg`}>/mês</span>
              </div>

              <div className="mt-12 space-y-6 flex-1">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`mt-1 p-0.5 rounded-full ${plan.dark ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
                      <Check size={14} />
                    </div>
                    <span className={`text-sm font-bold ${plan.dark ? 'text-slate-300' : 'text-slate-600'}`}>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => plan.tier !== 'Free' && onUpgrade(plan.tier)}
                disabled={currentTier === plan.tier || plan.tier === 'Free'}
                className={`w-full mt-12 py-6 rounded-[2rem] font-black text-sm transition-all shadow-2xl active:scale-95 ${plan.buttonClass}`}
              >
                {currentTier === plan.tier ? 'Seu Plano Atual' : plan.tier === 'Free' ? 'Plano Gratuito' : `Ativar ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3">
           <Info size={16} /> Faturamento recorrente • Cancele a qualquer momento
        </div>
      </div>
    </div>
  );
};

export default PricingModal;
