
import React, { useState, useEffect } from 'react';
import { Database, Trash2, RefreshCcw, PlusCircle, Code, X, Save } from 'lucide-react';
import { Job, UserStats } from '../types';

interface DatabaseConsoleProps {
  userStats: UserStats;
  savedJobIds: string[];
  localJobs: Job[];
  onReset: () => void;
  onAddMockJob: () => void;
  onClearSaved: () => void;
}

const DatabaseConsole: React.FC<DatabaseConsoleProps> = ({ 
  userStats, 
  savedJobIds, 
  localJobs, 
  onReset, 
  onAddMockJob,
  onClearSaved 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'raw' | 'actions'>('raw');

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-[200] p-4 bg-gray-900 text-white rounded-full shadow-2xl hover:scale-110 transition-all border-2 border-gray-700 flex items-center gap-2 group"
      >
        <Database size={20} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-xs font-black uppercase tracking-widest whitespace-nowrap">Console DB</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-[300] w-96 bg-white rounded-[2.5rem] shadow-2xl border-4 border-gray-900 overflow-hidden flex flex-col animate-in slide-in-from-bottom-10">
      <div className="bg-gray-900 p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Database size={20} className="text-blue-400" />
          <h3 className="text-white font-black text-sm uppercase tracking-widest">Motor de Dados</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
          <X size={20} />
        </button>
      </div>

      <div className="flex border-b border-gray-100">
        <button 
          onClick={() => setActiveTab('raw')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${activeTab === 'raw' ? 'text-blue-600 bg-blue-50/50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          Explorador JSON
        </button>
        <button 
          onClick={() => setActiveTab('actions')}
          className={`flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors ${activeTab === 'actions' ? 'text-blue-600 bg-blue-50/50' : 'text-gray-400 hover:bg-gray-50'}`}
        >
          Ações DB
        </button>
      </div>

      <div className="p-6 max-h-[400px] overflow-y-auto custom-scrollbar">
        {activeTab === 'raw' ? (
          <div className="space-y-4">
            <div>
              <label className="text-[9px] font-black text-gray-400 uppercase mb-2 block">Esquema Stats Usuário</label>
              <pre className="p-4 bg-gray-50 rounded-2xl text-[10px] font-mono text-blue-700 overflow-x-auto border border-gray-100">
                {JSON.stringify(userStats, null, 2)}
              </pre>
            </div>
            <div>
              <label className="text-[9px] font-black text-gray-400 uppercase mb-2 block">Índice de Chaves Salvas</label>
              <pre className="p-4 bg-gray-50 rounded-2xl text-[10px] font-mono text-green-700 overflow-x-auto border border-gray-100">
                {JSON.stringify(savedJobIds, null, 2)}
              </pre>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <button 
              onClick={onAddMockJob}
              className="w-full p-4 bg-blue-50 text-blue-600 rounded-2xl border-2 border-blue-100 hover:bg-blue-100 transition-all flex items-center gap-3 font-bold text-xs"
            >
              <PlusCircle size={18} /> Injetar Vaga Simulada
            </button>
            <button 
              onClick={onClearSaved}
              className="w-full p-4 bg-orange-50 text-orange-600 rounded-2xl border-2 border-orange-100 hover:bg-orange-100 transition-all flex items-center gap-3 font-bold text-xs"
            >
              <Trash2 size={18} /> Limpar Vagas Salvas
            </button>
            <div className="pt-4 border-t border-gray-100">
              <button 
                onClick={onReset}
                className="w-full p-4 bg-red-600 text-white rounded-2xl hover:bg-red-700 transition-all flex items-center gap-3 font-bold text-xs shadow-lg shadow-red-100"
              >
                <RefreshCcw size={18} /> Reset de Fábrica (Purge)
              </button>
              <p className="text-[9px] text-gray-400 mt-3 text-center font-bold italic uppercase">Ação irreversível: Limpa localStorage e estados.</p>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Tabelas: 3 Ativas</span>
        <div className="flex items-center gap-2">
           <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
           <span className="text-[10px] font-bold text-green-600">Sincronizado</span>
        </div>
      </div>
    </div>
  );
};

export default DatabaseConsole;
