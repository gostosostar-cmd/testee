import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface ExitPopupProps {
  onClose: () => void;
}

export default function ExitPopup({ onClose }: ExitPopupProps) {
  const [whatsapp, setWhatsapp] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent('Quero receber meu relatório resumido no WhatsApp!');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-block bg-red-600/20 border border-red-600 rounded-full p-3 mb-4">
            <span className="text-4xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Espere! Última Chance
          </h2>
          <p className="text-gray-300">
            Que tal um atalho? Enviamos seu relatório resumido direto no WhatsApp em 3 minutos.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="whatsapp-popup" className="block text-sm font-medium text-gray-300 mb-2">
              Seu WhatsApp
            </label>
            <input
              type="tel"
              id="whatsapp-popup"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="(11) 99999-9999"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-600/20"
          >
            Quero Receber Agora →
          </button>

          <p className="text-xs text-gray-400 text-center">
            Resposta em até 3 minutos • Sem custo adicional
          </p>
        </form>
      </div>
    </div>
  );
}

export function useExitIntent(onExit: () => void) {
  useEffect(() => {
    let hasShown = sessionStorage.getItem('exit_popup_shown');

    const handleMouseLeave = (e: MouseEvent) => {
      if (hasShown) return;
      if (e.clientY <= 0) {
        onExit();
        sessionStorage.setItem('exit_popup_shown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [onExit]);
}
