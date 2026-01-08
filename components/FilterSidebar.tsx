
import React, { useState } from 'react';
// Added SlidersHorizontal to the imports to resolve the 'Cannot find name' error on line 54
import { Filter, Search, X, BellPlus, Code, Bookmark, Trash2, Power, SlidersHorizontal } from 'lucide-react';
import { ALL_SKILLS } from '../constants';
import { SavedFilter } from '../types';

interface FilterSidebarProps {
  onSearchChange: (val: string) => void;
  onTypeChange: (val: string) => void;
  onLocationChange: (val: string) => void;
  onSkillsChange: (skills: string[]) => void;
  onSaveFilter: (name: string) => void;
  onToggleSavedFilter: (id: string) => void;
  onDeleteSavedFilter: (id: string) => void;
  currentType: string;
  selectedSkills: string[];
  savedFilters: SavedFilter[];
  isFilterSaved?: boolean;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ 
  onSearchChange, 
  onTypeChange, 
  onLocationChange,
  onSkillsChange,
  onSaveFilter,
  onToggleSavedFilter,
  onDeleteSavedFilter,
  currentType,
  selectedSkills,
  savedFilters,
  isFilterSaved
}) => {
  const [newFilterName, setNewFilterName] = useState('');

  const toggleSkill = (skill: string) => {
    if (selectedSkills.includes(skill)) {
      onSkillsChange(selectedSkills.filter(s => s !== skill));
    } else {
      onSkillsChange([...selectedSkills, skill]);
    }
  };

  const handleSave = () => {
    if (!newFilterName.trim()) return;
    onSaveFilter(newFilterName);
    setNewFilterName('');
  };

  return (
    <aside className="bg-white p-6 rounded-[2.5rem] w-full flex-shrink-0 sticky top-24 h-fit max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {/* SlidersHorizontal icon is now correctly imported */}
          <SlidersHorizontal size={20} className="text-indigo-600" />
          <h2 className="font-black text-slate-900 uppercase text-xs tracking-widest">Filtros</h2>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Busca Direta</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
            <input 
              type="text" 
              placeholder="Cargo ou empresa..."
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white transition-all font-medium text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Geolocalização</label>
          <select 
            onChange={(e) => onLocationChange(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all font-medium text-sm appearance-none cursor-pointer"
          >
            <option value="">Todo o Brasil</option>
            <option value="São Paulo">São Paulo</option>
            <option value="Rio de Janeiro">Rio de Janeiro</option>
            <option value="Remoto">100% Remoto</option>
          </select>
        </div>

        <div>
          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            Competências
          </label>
          <div className="flex flex-wrap gap-1.5 mt-2 max-h-40 overflow-y-auto p-1 custom-scrollbar">
            {ALL_SKILLS.map(skill => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all border uppercase tracking-tighter ${
                  selectedSkills.includes(skill)
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-200 hover:text-indigo-600'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3">Contrato</label>
          <div className="space-y-2">
            {['CLT / Integral', 'Remoto', 'PJ / Contrato', 'Meio Período'].map(type => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={currentType === type}
                  onChange={() => onTypeChange(type === currentType ? '' : type)}
                  className="w-4 h-4 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
                <span className="text-xs font-bold text-slate-500 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-50 space-y-3">
          <button 
            onClick={() => {
              onSearchChange('');
              onTypeChange('');
              onLocationChange('');
              onSkillsChange([]);
            }}
            className="w-full py-2 flex items-center justify-center gap-2 text-[10px] font-black text-slate-400 hover:text-rose-500 transition-colors uppercase tracking-widest"
          >
            <X size={14} /> Resetar Filtros
          </button>
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
