
import React, { useState } from 'react';
import { User, Experience, Education } from '../types';
import { 
  User as UserIcon, Briefcase, GraduationCap, Target, 
  ChevronRight, ChevronLeft, Sparkles, Plus, Trash2, 
  CheckCircle2, Loader2, Wand2, Save, Calendar, Building2, UserCircle2, FileText, BookOpen
} from 'lucide-react';
import { optimizeBio } from '../services/geminiService';

interface ProfileRegistrationProps {
  onComplete: (user: User) => void;
  initialData?: User | null;
  onCancel?: () => void;
}

const ProfileRegistration: React.FC<ProfileRegistrationProps> = ({ onComplete, initialData, onCancel }) => {
  const [step, setStep] = useState(1);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [lastProcessedBio, setLastProcessedBio] = useState(initialData?.bio || '');
  
  const [formData, setFormData] = useState<Partial<User>>(initialData || {
    name: '',
    role: '',
    bio: '',
    skills: [],
    experiences: [],
    education: [],
    preferences: {
      targetRoles: [],
      minSalary: '',
      workModels: ['Remoto'],
      contractTypes: ['CLT'],
      industries: []
    }
  });

  const isEditing = !!initialData;

  const handleOptimizeBio = async () => {
    if (!formData.bio || formData.bio.length < 10 || formData.bio === lastProcessedBio || isOptimizing) return;
    
    setIsOptimizing(true);
    try {
      const optimized = await optimizeBio(formData.bio);
      if (optimized && optimized !== formData.bio) {
        setFormData(prev => ({ ...prev, bio: optimized }));
        setLastProcessedBio(optimized);
      } else {
        setLastProcessedBio(formData.bio);
      }
    } catch (error) {
      console.error("Erro ao otimizar bio:", error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const addItem = (type: 'experiences' | 'education') => {
    if (type === 'experiences') {
      const newExp: Experience = { id: Date.now().toString(), company: '', role: '', period: '', description: '' };
      setFormData(prev => ({ ...prev, experiences: [...(prev.experiences || []), newExp] }));
    } else {
      const newEdu: Education = { id: Date.now().toString(), institution: '', degree: '', year: '' };
      setFormData(prev => ({ ...prev, education: [...(prev.education || []), newEdu] }));
    }
  };

  const removeItem = (type: 'experiences' | 'education', id: string) => {
    setFormData(prev => ({ 
      ...prev, 
      [type]: (prev[type] as any[])?.filter((item: any) => item.id !== id) 
    }));
  };

  const updateExperience = (idx: number, field: keyof Experience, value: string) => {
    const next = [...(formData.experiences || [])];
    next[idx] = { ...next[idx], [field]: value };
    setFormData({ ...formData, experiences: next });
  };

  const updateEducation = (idx: number, field: keyof Education, value: string) => {
    const next = [...(formData.education || [])];
    next[idx] = { ...next[idx], [field]: value };
    setFormData({ ...formData, education: next });
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const stepsCount = isEditing ? 4 : 5;

  return (
    <div className="max-w-4xl mx-auto py-12 px-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
      {/* Progress Header */}
      <div className="flex justify-between items-center mb-12">
        {Array.from({ length: stepsCount }).map((_, i) => {
          const s = i + 1;
          return (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black transition-all ${
                step >= s ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 text-slate-400'
              }`}>
                {step > s ? <CheckCircle2 size={20} /> : s}
              </div>
              {s < stepsCount && <div className={`h-1 flex-1 mx-4 rounded-full ${step > s ? 'bg-indigo-600' : 'bg-slate-100'}`} />}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[3.5rem] shadow-premium border border-slate-100 p-10 lg:p-14">
        {step === 1 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><UserIcon size={32} /></div>
               <div>
                  <h2 className="text-2xl font-black text-slate-900">{isEditing ? 'Editar Essenciais' : 'Essenciais do Perfil'}</h2>
                  <p className="text-sm font-semibold text-slate-500 italic">Como você quer ser visto pelo mercado?</p>
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nome Completo</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Ex: Vitor Rossi"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cargo Atual / Principal</label>
                  <input 
                    type="text" 
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value})}
                    placeholder="Ex: Senior Product Designer"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-600 outline-none font-bold"
                  />
               </div>
            </div>

            <div className="space-y-2 relative">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex justify-between">
                 Resumo Profissional (Bio)
                 <div className="flex items-center gap-2">
                    {isOptimizing && (
                      <div className="flex items-center gap-1.5 text-indigo-600 animate-pulse">
                        <Loader2 size={12} className="animate-spin" />
                        <span className="text-[9px] font-black uppercase">IA Otimizando...</span>
                      </div>
                    )}
                    <button 
                      onClick={(e) => { e.preventDefault(); handleOptimizeBio(); }}
                      disabled={!formData.bio || isOptimizing}
                      className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-all disabled:opacity-30"
                    >
                      <Wand2 size={12} />
                      <span className="text-[9px] font-black uppercase">Melhorar Bio</span>
                    </button>
                 </div>
               </label>
               <textarea 
                 rows={4}
                 value={formData.bio}
                 onChange={e => setFormData({...formData, bio: e.target.value})}
                 onBlur={handleOptimizeBio}
                 placeholder="Fale sobre sua trajetória..."
                 className={`w-full px-6 py-4 bg-slate-50 border rounded-[2rem] focus:ring-2 focus:ring-indigo-600 outline-none font-medium leading-relaxed transition-all ${isOptimizing ? 'border-indigo-300 ring-2 ring-indigo-50 opacity-70' : 'border-slate-100'}`}
               />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><Briefcase size={32} /></div>
               <div>
                  <h2 className="text-2xl font-black text-slate-900">Jornada Profissional</h2>
                  <p className="text-sm font-semibold text-slate-500 italic">Adicione suas experiências mais relevantes e conquistas.</p>
               </div>
            </div>

            <div className="space-y-10">
              {formData.experiences?.map((exp, idx) => (
                <div key={exp.id} className="p-8 sm:p-10 bg-slate-50/50 rounded-[3rem] border border-slate-100 relative group transition-all hover:bg-white hover:shadow-xl hover:shadow-slate-100">
                   <button 
                    onClick={() => removeItem('experiences', exp.id)} 
                    className="absolute -top-3 -right-3 p-3 bg-white text-slate-300 hover:text-rose-500 shadow-lg rounded-full border border-slate-100 hover:border-rose-100 transition-all active:scale-90"
                   >
                    <Trash2 size={18} />
                   </button>
                   
                   <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Building2 size={12} className="text-indigo-500" /> Empresa
                          </label>
                          <input 
                            placeholder="Ex: Google Brasil" 
                            value={exp.company} 
                            onChange={e => updateExperience(idx, 'company', e.target.value)} 
                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                            <UserCircle2 size={12} className="text-indigo-500" /> Cargo
                          </label>
                          <input 
                            placeholder="Ex: Desenvolvedor Senior" 
                            value={exp.role} 
                            onChange={e => updateExperience(idx, 'role', e.target.value)} 
                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                          <Calendar size={12} className="text-indigo-500" /> Período
                        </label>
                        <input 
                          placeholder="Ex: Jan 2021 - Presente" 
                          value={exp.period} 
                          onChange={e => updateExperience(idx, 'period', e.target.value)} 
                          className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                          <FileText size={12} className="text-indigo-500" /> Principais Responsabilidades e Resultados
                        </label>
                        <textarea 
                          rows={3}
                          placeholder="Descreva o que você realizou e as tecnologias que utilizou..." 
                          value={exp.description} 
                          onChange={e => updateExperience(idx, 'description', e.target.value)} 
                          className="w-full bg-white px-6 py-4 rounded-3xl border border-slate-200 outline-none text-sm font-medium text-slate-600 focus:ring-2 focus:ring-indigo-600 transition-all leading-relaxed"
                        />
                      </div>
                   </div>
                </div>
              ))}
              <button 
                onClick={() => addItem('experiences')} 
                className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[2.5rem] text-slate-400 font-black flex items-center justify-center gap-3 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all group"
              >
                <Plus size={24} /> Adicionar Nova Experiência
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><GraduationCap size={32} /></div>
               <div>
                  <h2 className="text-2xl font-black text-slate-900">Educação e Formação</h2>
                  <p className="text-sm font-semibold text-slate-500 italic">Onde você construiu seu conhecimento acadêmico?</p>
               </div>
            </div>

            <div className="space-y-10">
              {formData.education?.map((edu, idx) => (
                <div key={edu.id} className="p-8 sm:p-10 bg-slate-50/50 rounded-[3rem] border border-slate-100 relative group transition-all hover:bg-white hover:shadow-xl">
                   <button 
                    onClick={() => removeItem('education', edu.id)} 
                    className="absolute -top-3 -right-3 p-3 bg-white text-slate-300 hover:text-rose-500 shadow-lg rounded-full border border-slate-100 transition-all active:scale-90"
                   >
                    <Trash2 size={18} />
                   </button>
                   
                   <div className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                            <Building2 size={12} className="text-indigo-500" /> Instituição
                          </label>
                          <input 
                            placeholder="Ex: USP, FIAP, Alura..." 
                            value={edu.institution} 
                            onChange={e => updateEducation(idx, 'institution', e.target.value)} 
                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                            <BookOpen size={12} className="text-indigo-500" /> Curso / Grau
                          </label>
                          <input 
                            placeholder="Ex: Bacharelado em Design" 
                            value={edu.degree} 
                            onChange={e => updateEducation(idx, 'degree', e.target.value)} 
                            className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] flex items-center gap-2">
                          <Calendar size={12} className="text-indigo-500" /> Ano de Conclusão
                        </label>
                        <input 
                          placeholder="Ex: 2024" 
                          value={edu.year} 
                          onChange={e => updateEducation(idx, 'year', e.target.value)} 
                          className="w-full bg-white px-6 py-4 rounded-2xl border border-slate-200 outline-none font-bold text-slate-800 focus:ring-2 focus:ring-indigo-600 transition-all"
                        />
                      </div>
                   </div>
                </div>
              ))}
              <button 
                onClick={() => addItem('education')} 
                className="w-full py-6 border-2 border-dashed border-slate-200 rounded-[2.5rem] text-slate-400 font-black flex items-center justify-center gap-3 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all group"
              >
                <Plus size={24} /> Adicionar Nova Formação
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-in slide-in-from-right duration-500">
            <div className="flex items-center gap-4 mb-8">
               <div className="bg-indigo-50 p-4 rounded-3xl text-indigo-600"><Target size={32} /></div>
               <div>
                  <h2 className="text-2xl font-black text-slate-900">Mapeamento de Carreira</h2>
                  <p className="text-sm font-semibold text-slate-500 italic">Quais são seus próximos passos ideais?</p>
               </div>
            </div>

            <div className="space-y-8">
               <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Modelos de Trabalho</label>
                  <div className="flex flex-wrap gap-4">
                     {['Remoto', 'Híbrido', 'Presencial'].map(m => (
                       <button 
                        key={m}
                        onClick={() => {
                          const current = formData.preferences?.workModels || [];
                          const next = current.includes(m as any) ? current.filter(x => x !== m) : [...current, m as any];
                          setFormData({...formData, preferences: {...formData.preferences!, workModels: next}});
                        }}
                        className={`px-8 py-4 rounded-2xl font-black text-sm border-2 transition-all ${
                          formData.preferences?.workModels.includes(m as any) 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                          : 'bg-white border-slate-100 text-slate-400 hover:border-indigo-200'
                        }`}
                       >
                         {m}
                       </button>
                     ))}
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pretensão Salarial Mínima (R$)</label>
                    <input type="text" placeholder="Ex: 12.000" value={formData.preferences?.minSalary} onChange={e => setFormData({...formData, preferences: {...formData.preferences!, minSalary: e.target.value}})} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sua Tech Stack (Vírgula)</label>
                    <input type="text" placeholder="React, Figma..." value={formData.skills?.join(', ')} onChange={e => setFormData({...formData, skills: e.target.value.split(',').map(s => s.trim())})} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl font-bold"/>
                  </div>
               </div>
            </div>
          </div>
        )}

        {step === 5 && !isEditing && (
          <div className="space-y-10 text-center py-10 animate-in zoom-in-95 duration-500">
             <div className="w-24 h-24 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center text-white mx-auto shadow-2xl">
                <Sparkles size={48} className="animate-pulse" />
             </div>
             <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">Tudo pronto para brilhar!</h2>
                <p className="text-slate-500 font-medium max-w-md mx-auto mt-4">Nossa IA já está mapeando as melhores oportunidades para você.</p>
             </div>
          </div>
        )}

        <div className="mt-16 pt-10 border-t border-slate-50 flex justify-between items-center">
          <div className="flex gap-4">
             {step > 1 ? (
               <button onClick={prevStep} className="px-8 py-4 bg-slate-50 text-slate-500 font-black rounded-2xl flex items-center gap-2 hover:bg-slate-100 transition-all">
                 <ChevronLeft size={20} /> Voltar
               </button>
             ) : isEditing && onCancel ? (
               <button onClick={onCancel} className="px-8 py-4 bg-rose-50 text-rose-500 font-black rounded-2xl hover:bg-rose-100 transition-all">Cancelar</button>
             ) : <div />}
          </div>

          <div className="flex gap-4">
            {step < stepsCount ? (
              <button onClick={nextStep} className="px-10 py-4 bg-indigo-600 text-white font-black rounded-2xl flex items-center gap-3 shadow-xl hover:bg-indigo-700 transition-all">
                Próximo <ChevronRight size={20} />
              </button>
            ) : (
              <button onClick={() => onComplete(formData as User)} className="px-12 py-5 bg-gradient-to-r from-indigo-600 to-violet-700 text-white font-black rounded-[2rem] flex items-center gap-3 shadow-2xl hover:scale-105 transition-all">
                {isEditing ? 'Salvar Alterações' : 'Finalizar Cadastro'} {isEditing ? <Save size={20} /> : <Sparkles size={20} />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileRegistration;
