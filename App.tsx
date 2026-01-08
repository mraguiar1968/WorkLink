
import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_JOBS, MOCK_POSTS, MOCK_USERS } from './constants';
import { Job, Post, User, UserStats, UserTier, SavedFilter, Notification } from './types';
import JobCard from './components/JobCard';
import StatsDashboard from './components/StatsDashboard';
import AICareerCoach from './components/AICareerCoach';
import Logo from './components/Logo';
import DatabaseConsole from './components/DatabaseConsole';
import InterviewSimulator from './components/InterviewSimulator';
import PricingModal from './components/PricingModal';
import NetworkNexus from './components/NetworkNexus';
import ProfileVideoPitch from './components/ProfileVideoPitch';
import ProfileRegistration from './components/ProfileRegistration';
import JobMap from './components/JobMap';
import FilterSidebar from './components/FilterSidebar';
import NotificationPanel from './components/NotificationPanel';
import JobInsights from './components/JobInsights';
import { 
  Home, Users, Briefcase, Brain, Bell, Search, 
  Sparkles, PlusCircle, Bookmark, Zap, X, Rocket, Video, Loader2, Trophy,
  ShieldCheck, User as UserIcon, Mic, Lock, Crown, ArrowLeft
} from 'lucide-react';

const App: React.FC = () => {
  // A aba inicial é 'feed' (Página Inicial)
  const [activeTab, setActiveTab] = useState<'feed' | 'rede' | 'vagas' | 'ia' | 'perfil' | 'salvos'>('feed');
  const [isRegistered, setIsRegistered] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [localJobs, setLocalJobs] = useState<Job[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isSimulating, setIsSimulating] = useState<Job | null>(null);
  const [showPricing, setShowPricing] = useState(false);
  
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [isApiKeySelected, setIsApiKeySelected] = useState<boolean | null>(null);

  const [userStats, setUserStats] = useState<UserStats>({
    profileScore: 0,
    applicationsCount: 0,
    interviewsCount: 0,
    level: 1,
    xp: 0,
    aiTokens: 1,
    tier: 'Free'
  });

  useEffect(() => {
    const checkApiKey = async () => {
      if (typeof (window as any).aistudio !== 'undefined') {
        const hasKey = await (window as any).aistudio.hasSelectedApiKey();
        setIsApiKeySelected(hasKey);
      } else {
        setIsApiKeySelected(true);
      }
    };
    checkApiKey();

    const savedUser = localStorage.getItem('worklink_user');
    const storedSavedIds = localStorage.getItem('worklink_saved_jobs');
    
    if (storedSavedIds) {
      setSavedJobIds(JSON.parse(storedSavedIds));
    }

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setCurrentUser(parsedUser);
      setIsRegistered(true);
      setUserStats(prev => ({ 
        ...prev, 
        profileScore: 100, 
        level: 5, 
        xp: 4200, 
        tier: parsedUser.tier || 'Free',
        aiTokens: parsedUser.tier === 'Platinum' ? 999 : parsedUser.tier === 'Gold' ? 10 : 1
      }));
    }
    
    setNotifications([
      {
        id: 'n1',
        type: 'match',
        title: 'Nova Vaga Compatível',
        message: 'Uma nova oportunidade de Frontend Sênior na TechNova combina com você!',
        read: false,
        createdAt: new Date(),
        jobId: '1'
      }
    ]);

    setTimeout(() => setIsLoading(false), 1200);
  }, []);

  const handleToggleSave = (jobId: string) => {
    setSavedJobIds(prev => {
      const next = prev.includes(jobId) ? prev.filter(id => id !== jobId) : [jobId, ...prev];
      localStorage.setItem('worklink_saved_jobs', JSON.stringify(next));
      return next;
    });
  };

  const allJobsList = useMemo(() => [...MOCK_JOBS, ...localJobs], [localJobs]);

  const filteredJobs = useMemo(() => {
    return allJobsList.filter(job => {
      const matchesSearch = !searchTerm || 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !selectedType || job.type.includes(selectedType);
      const matchesLocation = !selectedLocation || (selectedLocation === 'Remoto' ? job.location.includes('Remoto') : job.location.includes(selectedLocation));
      const matchesSkills = selectedSkills.length === 0 || selectedSkills.every(skill => job.skills.includes(skill));
      return matchesSearch && matchesType && matchesLocation && matchesSkills;
    });
  }, [allJobsList, searchTerm, selectedType, selectedLocation, selectedSkills]);

  const handleOpenSelectKey = async () => {
    if (typeof (window as any).aistudio !== 'undefined') {
      await (window as any).aistudio.openSelectKey();
      setIsApiKeySelected(true);
    }
  };

  const handleCompleteRegistration = (userData: User) => {
    const finalUser = {
      ...userData,
      id: currentUser?.id || `u-${Date.now()}`,
      avatar: currentUser?.avatar || `https://i.pravatar.cc/150?u=${userData.name}`,
      connectionsCount: currentUser?.connectionsCount || 0,
      level: currentUser?.level || 1,
      xp: currentUser?.xp || 100,
      influenceScore: currentUser?.influenceScore || 450,
      completeness: 100,
      tier: currentUser?.tier || 'Free'
    };
    setCurrentUser(finalUser);
    localStorage.setItem('worklink_user', JSON.stringify(finalUser));
    setIsRegistered(true);
    setIsEditingProfile(false);
    setUserStats(prev => ({ 
      ...prev, 
      tier: finalUser.tier,
      aiTokens: finalUser.tier === 'Platinum' ? 999 : finalUser.tier === 'Gold' ? 10 : 1
    }));
  };

  const handleUpgrade = (tier: UserTier) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, tier };
    setCurrentUser(updatedUser);
    localStorage.setItem('worklink_user', JSON.stringify(updatedUser));
    setUserStats(prev => ({ ...prev, tier, aiTokens: tier === 'Platinum' ? 999 : tier === 'Gold' ? 10 : 1 }));
    setShowPricing(false);
  };

  const goHome = () => {
    setActiveTab('feed');
    setSelectedJob(null);
    setIsSimulating(null);
    setShowPricing(false);
    setIsNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) return <div className="min-h-screen bg-white flex flex-col items-center justify-center"><Logo size="lg" className="animate-pulse mb-8" /><Loader2 className="animate-spin text-indigo-600" /></div>;

  if (isApiKeySelected === false) return <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 text-center"><Logo size="lg" className="mb-12" /><div className="max-w-md bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100"><h2 className="text-2xl font-black mb-4">API Key Necessária</h2><button onClick={handleOpenSelectKey} className="w-full py-4 bg-indigo-600 text-white font-black rounded-2xl">Configurar Agora</button></div></div>;

  if (!isRegistered || isEditingProfile) return <ProfileRegistration onComplete={handleCompleteRegistration} initialData={isEditingProfile ? currentUser : null} onCancel={isEditingProfile ? () => setIsEditingProfile(false) : undefined} />;

  const navItems = [
    { id: 'feed', icon: <Home size={22} />, label: 'Início' },
    { id: 'rede', icon: <Users size={22} />, label: 'Rede' },
    { id: 'vagas', icon: <Briefcase size={22} />, label: 'Vagas' },
    { id: 'ia', icon: <Brain size={22} />, label: 'IA Elite' },
    { id: 'salvos', icon: <Bookmark size={22} />, label: 'Salvos' },
    { id: 'perfil', icon: <UserIcon size={22} />, label: 'Perfil' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 md:pb-0">
      <nav className="sticky top-0 z-[100] glass border-b border-slate-200/60 h-20 px-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <button onClick={goHome} className="hover:opacity-80 transition-opacity active:scale-95">
          <Logo size="md" />
        </button>
        
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id as any)} 
              className={`relative px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === item.id ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {item.label}
              {activeTab === item.id && <span className="absolute bottom-0 left-6 right-6 h-0.5 bg-indigo-600 rounded-full" />}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsNotificationsOpen(true)} className="p-3 bg-slate-50 rounded-2xl relative transition-all hover:bg-slate-100">
            <Bell size={22} className="text-slate-500" />
            {notifications.some(n => !n.read) && <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white" />}
          </button>
          <button onClick={() => setShowPricing(true)} className={`p-3 rounded-2xl transition-all active:scale-95 ${userStats.tier === 'Platinum' ? 'bg-indigo-600 text-white' : userStats.tier === 'Gold' ? 'bg-amber-100 text-amber-600' : 'bg-slate-50 text-slate-400'}`}>
            <Crown size={22} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 space-y-8">
           {activeTab === 'vagas' ? (
             <div className="space-y-6">
                <button 
                  onClick={goHome}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-white border border-slate-100 rounded-2xl text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                >
                  <Home size={14} /> Voltar ao Início
                </button>
                <FilterSidebar onSearchChange={setSearchTerm} onTypeChange={setSelectedType} onLocationChange={setSelectedLocation} onSkillsChange={setSelectedSkills} onSaveFilter={() => {}} onToggleSavedFilter={() => {}} onDeleteSavedFilter={() => {}} currentType={selectedType} selectedSkills={selectedSkills} savedFilters={[]} />
             </div>
           ) : (
             <div className="space-y-6">
                {activeTab !== 'feed' && (
                  <button 
                    onClick={goHome}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-white border border-slate-100 rounded-2xl text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm animate-in fade-in slide-in-from-top-2"
                  >
                    <Home size={14} /> Ir para o Início
                  </button>
                )}
                <div className="bg-white rounded-[2.5rem] shadow-premium p-8 text-center border border-slate-100 animate-slide-up">
                  <div className="relative inline-block">
                    <img src={currentUser?.avatar} className={`w-24 h-24 rounded-3xl mx-auto border-4 shadow-xl ${userStats.tier === 'Platinum' ? 'border-indigo-500' : userStats.tier === 'Gold' ? 'border-amber-400' : 'border-indigo-50'}`} />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center text-white"><ShieldCheck size={12} /></div>
                  </div>
                  <h3 className="mt-4 font-black text-xl text-slate-900">{currentUser?.name}</h3>
                  <p className="text-slate-400 font-bold text-xs uppercase mt-1 tracking-wider">{currentUser?.role}</p>
                </div>
                <StatsDashboard />
             </div>
           )}
        </div>

        <div className="lg:col-span-9 space-y-8">
          {activeTab === 'feed' && (
             <div className="space-y-8">
               <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
                  <img src={currentUser?.avatar} className="w-12 h-12 rounded-2xl" />
                  <button onClick={() => setActiveTab('perfil')} className="flex-1 bg-slate-50 text-left px-6 py-4 rounded-2xl text-slate-400 font-medium hover:bg-slate-100 transition-colors">No que você está pensando, {currentUser?.name?.split(' ')[0]}?</button>
                  <button className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all"><PlusCircle size={22} /></button>
               </div>
               {MOCK_POSTS.map(post => (
                 <div key={post.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm animate-slide-up">
                    <div className="flex items-center gap-4 mb-6">
                       <img src={post.author.avatar} className="w-10 h-10 rounded-xl" />
                       <div>
                          <h4 className="font-black text-slate-900 leading-none">{post.author.name}</h4>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.author.role}</span>
                       </div>
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">{post.content}</p>
                    {post.imageUrl && <img src={post.imageUrl} className="mt-6 rounded-3xl w-full object-cover max-h-96" />}
                 </div>
               ))}
             </div>
          )}
          {activeTab === 'vagas' && filteredJobs.map((j) => <JobCard key={j.id} job={j} onClick={setSelectedJob} onToggleSave={handleToggleSave} isSaved={savedJobIds.includes(j.id)} />)}
          {activeTab === 'ia' && <AICareerCoach onAction={() => true} tokens={userStats.aiTokens} />}
          {activeTab === 'rede' && (
            <div className="relative">
              {userStats.tier === 'Free' && (
                <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#f8fafc]/80 backdrop-blur-md rounded-[3.5rem] p-10 text-center">
                  <div className="p-6 bg-amber-100 text-amber-600 rounded-full mb-6">
                    <Lock size={48} />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 mb-4">Rede Nexus Bloqueada</h2>
                  <p className="text-slate-500 font-medium max-w-md mb-10 text-lg">O acesso às conexões inteligentes e sugestões estratégicas é exclusivo para membros Profissionais.</p>
                  <button onClick={() => setShowPricing(true)} className="px-12 py-5 bg-indigo-600 text-white font-black rounded-[2rem] shadow-2xl hover:scale-105 transition-all text-lg">
                    Desbloquear Agora
                  </button>
                </div>
              )}
              <NetworkNexus currentUser={currentUser} />
            </div>
          )}
          {activeTab === 'perfil' && (
            <div className="space-y-10">
              {userStats.tier === 'Platinum' ? (
                <ProfileVideoPitch userName={currentUser?.name || ''} userBio={currentUser?.bio || ''} />
              ) : (
                <div className="bg-slate-900 p-10 rounded-[3.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 border-4 border-indigo-500/20 shadow-2xl">
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-black mb-4 flex items-center gap-3 justify-center md:justify-start">
                      <Video className="text-indigo-400" /> Pitch em Vídeo (Veo 3.1)
                    </h3>
                    <p className="text-slate-400 font-medium text-lg leading-relaxed">Crie uma apresentação profissional cinematográfica em 4K gerada por IA.</p>
                  </div>
                  <button onClick={() => setShowPricing(true)} className="px-10 py-5 bg-indigo-600 text-white font-black rounded-[2rem] shadow-xl hover:bg-indigo-700 whitespace-nowrap">Seja Elite</button>
                </div>
              )}
            </div>
          )}
          {activeTab === 'salvos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up">
               {allJobsList.filter(j => savedJobIds.includes(j.id)).map(j => (
                 <JobCard key={j.id} job={j} onClick={setSelectedJob} onToggleSave={handleToggleSave} isSaved={true} />
               ))}
            </div>
          )}
        </div>
      </main>

      {selectedJob && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-xl">
           <div className="bg-white w-full max-w-6xl rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row max-h-[90vh] animate-in zoom-in-95">
              <div className="lg:w-1/2 p-12 overflow-y-auto custom-scrollbar bg-white">
                 <div className="flex items-center gap-6 mb-8">
                    <img src={selectedJob.logo} className="w-24 h-24 rounded-[2rem] border-4 border-slate-50 shadow-xl" />
                    <div>
                       <h2 className="text-4xl font-black tracking-tight text-slate-900">{selectedJob.title}</h2>
                       <p className="text-xl font-bold text-indigo-600">{selectedJob.company}</p>
                    </div>
                 </div>
                 <div className="space-y-8">
                    <div>
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Sobre a Oportunidade</h4>
                       <p className="text-slate-600 leading-relaxed font-medium text-lg">{selectedJob.description}</p>
                    </div>
                    <div className="pt-10 border-t border-slate-50 space-y-4">
                       <button onClick={() => { setUserStats(prev => ({...prev, xp: prev.xp + 500})); setSelectedJob(null); }} className="w-full py-6 bg-indigo-600 text-white font-black rounded-3xl text-xl shadow-2xl shadow-indigo-100 flex items-center justify-center gap-3 transition-all hover:bg-indigo-700 active:scale-95">Aplicar para este Desafio <Rocket size={24} /></button>
                       <button onClick={() => { 
                          if (userStats.tier === 'Platinum') {
                            setSelectedJob(null); 
                            setIsSimulating(selectedJob); 
                          } else {
                            setShowPricing(true);
                          }
                       }} className="w-full py-6 bg-emerald-50 text-emerald-600 font-black rounded-3xl text-lg border-2 border-emerald-100 flex items-center justify-center gap-3 transition-all hover:bg-emerald-100 active:scale-95">Simular Entrevista <Mic size={24} /></button>
                       <div className="flex gap-4">
                         <button onClick={() => setSelectedJob(null)} className="flex-1 py-4 bg-slate-100 text-slate-500 font-black text-xs uppercase hover:bg-slate-200 rounded-2xl transition-all">Fechar</button>
                         <button onClick={goHome} className="flex-1 py-4 bg-slate-900 text-white font-black text-xs uppercase hover:bg-black rounded-2xl transition-all flex items-center justify-center gap-2"><Home size={14} /> Página Inicial</button>
                       </div>
                    </div>
                 </div>
              </div>
              <div className="lg:w-1/2 p-12 bg-slate-50 overflow-y-auto custom-scrollbar border-l border-slate-100">
                 <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3"><Sparkles size={24} className="text-indigo-600" /> IA Smart Insights</h3>
                 {currentUser && <JobInsights job={selectedJob} user={currentUser} onShowPricing={() => setShowPricing(true)} />}
              </div>
           </div>
        </div>
      )}

      {isSimulating && <InterviewSimulator job={isSimulating} onClose={() => { setUserStats(prev => ({...prev, xp: prev.xp + 1000})); setIsSimulating(null); }} onGoHome={goHome} />}
      <NotificationPanel isOpen={isNotificationsOpen} onClose={() => setIsNotificationsOpen(false)} notifications={notifications} onMarkAsRead={() => {}} onViewJob={(id) => { setSelectedJob(allJobsList.find(j => j.id === id) || null); setIsNotificationsOpen(false); }} />
      {showPricing && <PricingModal onClose={() => setShowPricing(false)} onUpgrade={handleUpgrade} currentTier={userStats.tier} onGoHome={goHome} />}
    </div>
  );
};

export default App;
