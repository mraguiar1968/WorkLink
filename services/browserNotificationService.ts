
export const BrowserNotificationService = {
  /**
   * Verifica se o navegador suporta notificações
   */
  isSupported: () => 'Notification' in window,

  /**
   * Obtém o estado atual da permissão
   */
  getPermissionState: () => {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  },

  /**
   * Solicita permissão ao usuário
   */
  requestPermission: async () => {
    if (!('Notification' in window)) return false;
    
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  },

  /**
   * Dispara uma notificação nativa
   */
  send: (title: string, options?: NotificationOptions) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;

    try {
      const defaultOptions: NotificationOptions = {
        icon: '/favicon.ico', // Fallback icon
        badge: '/favicon.ico',
        ...options
      };
      
      const notification = new Notification(title, defaultOptions);
      
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    } catch (e) {
      console.error("Falha ao disparar notificação nativa:", e);
    }
  }
};
