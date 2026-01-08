
import React, { useState, useEffect } from 'react';
import { Notification } from '../types';
import { X, Bell, Briefcase, Sparkles, Check, Globe, AlertCircle, BellRing } from 'lucide-react';
import { BrowserNotificationService } from '../services/browserNotificationService';

interface NotificationPanelProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onMarkAsRead: (id: string) => void;
  onViewJob: (jobId: string) => void;
  onClearAll?: () => void;
}

const NotificationPanel: React.FC<NotificationPanelProps> = ({ 
  notifications, 
  isOpen, 
  onClose, 
  onMarkAsRead,
  onViewJob,
  onClearAll
}) => {
  const [permissionState, setPermissionState] = useState(BrowserNotificationService.getPermissionState());

  useEffect(() => {
    if (isOpen) {
      setPermissionState(BrowserNotificationService.getPermissionState());
    }
  }, [isOpen]);

  const handleEnableNotifications = async () => {
    const granted = await BrowserNotificationService.requestPermission();
    setPermissionState(granted ? 'granted' : 'denied');
    
    if (granted) {
      BrowserNotificationService.send("WorkLink Ativo!", {
        body: "Você receberá alertas de novas vagas aqui mesmo.",
        tag: 'welcome'
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />
      
      {/* Panel */}
      <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <Bell size={18} />
            </div>
            <h2 className="font-bold text-gray-900">Notificações</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X size={20} className="text-gray-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Browser Notification Setup Card */}
          {permissionState !== 'granted' && permissionState !== 'unsupported' && (
            <div className="p-5 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] text-white shadow-xl shadow-blue-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Globe size={20} />
                </div>
                <h3 className="font-black text-sm uppercase tracking-widest">Alertas em Tempo Real</h3>
              </div>
              <p className="text-xs font-medium text-blue-100 mb-5 leading-relaxed">
                Receba avisos de novas vagas compatíveis direto na sua área de trabalho.
              </p>
              <button 
                onClick={handleEnableNotifications}
                className="w-full py-3 bg-white text-blue-700 font-black rounded-xl text-xs flex items-center justify-center gap-2 hover:bg-blue-50 transition-all active:scale-95"
              >
                <BellRing size={16} />
                {permissionState === 'denied' ? 'Reativar nas Configurações' : 'Ativar Notificações'}
              </button>
            </div>
          )}

          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-40">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Bell size={32} className="text-gray-200" />
              </div>
              <p className="text-gray-500 font-medium">Tudo limpo por aqui!</p>
            </div>
          ) : (
            notifications.map((notif) => (
              <div 
                key={notif.id}
                className={`p-4 rounded-2xl border transition-all ${notif.read ? 'bg-white border-gray-100 opacity-75' : 'bg-blue-50/50 border-blue-100 ring-1 ring-blue-100'}`}
              >
                <div className="flex gap-3">
                  <div className={`mt-1 p-2 rounded-lg ${notif.type === 'match' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                    {notif.type === 'match' ? <Briefcase size={16} /> : <Sparkles size={16} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className={`text-sm font-bold ${notif.read ? 'text-gray-700' : 'text-gray-900'}`}>{notif.title}</h4>
                      {!notif.read && (
                        <button 
                          onClick={() => onMarkAsRead(notif.id)}
                          className="text-blue-600 hover:text-blue-700 p-1"
                          title="Marcar como lida"
                        >
                          <Check size={14} />
                        </button>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notif.message}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[10px] text-gray-400">
                        {new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(notif.createdAt)}
                      </span>
                      {notif.jobId && (
                        <button 
                          onClick={() => onViewJob(notif.jobId!)}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Ver Vaga
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {notifications.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50/50">
            <button 
              onClick={onClearAll}
              className="w-full py-2.5 text-sm font-bold text-gray-500 hover:text-gray-700 transition-colors"
            >
              Limpar todas as notificações
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
