
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TRENDS_DATA } from '../constants';
import { TrendingUp, Users, Target, Activity } from 'lucide-react';

const StatsDashboard: React.FC = () => {
  return (
    <div className="bg-white p-10 rounded-[3.5rem] shadow-floating border border-slate-100 w-full animate-slide-up">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Análise de Mercado</h2>
          <p className="text-slate-500 text-sm font-semibold mt-1">Visão estratégica da demanda por competências</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-3 px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100">
            <TrendingUp size={22} className="text-emerald-600" />
            <div className="text-left">
              <div className="text-xs text-emerald-900 font-extrabold">+18.4% IA</div>
              <div className="text-[9px] text-emerald-600 font-black uppercase tracking-wider">Demanda Mensal</div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={TRENDS_DATA}>
            <defs>
              <linearGradient id="colorTech" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: '700'}} dy={15} />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '15px' }}
              itemStyle={{ fontSize: '13px', fontWeight: '800' }}
              cursor={{ stroke: '#4f46e5', strokeWidth: 2, strokeDasharray: '5 5' }}
              labelFormatter={(label) => `Mês: ${label}`}
            />
            <Area type="monotone" dataKey="tech" stroke="#4f46e5" fillOpacity={1} fill="url(#colorTech)" strokeWidth={4} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: 'Tecnologia', val: 'Crescimento Exponencial', color: 'bg-indigo-600', sub: 'Alta demanda por LLMs' },
          { label: 'Saúde', val: 'Estabilidade Sólida', color: 'bg-emerald-500', sub: 'Setor em consolidação' },
          { label: 'Finanças', val: 'Retomada Progressiva', color: 'bg-amber-500', sub: 'Foco em Fintechs' }
        ].map(item => (
          <div key={item.label} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-indigo-100 transition-all group">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-3 h-3 rounded-full ${item.color} shadow-lg shadow-current/30`}></div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.label}</span>
            </div>
            <div className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors">{item.val}</div>
            <p className="text-[10px] text-slate-400 font-bold mt-1">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsDashboard;
