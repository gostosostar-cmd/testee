import { useEffect } from 'react';
import { CheckCircle, Mail, MessageCircle, Download } from 'lucide-react';
import { useSearchParams } from '../router';
import { trackEvent } from '../lib/analytics';

export default function ThankYou() {
  const searchParams = useSearchParams();
  const leadId = searchParams.get('leadId');
  const plan = searchParams.get('plan');

  useEffect(() => {
    trackEvent('page_view', { page: 'thank_you', plan }, leadId || undefined);
  }, [leadId, plan]);

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Acabei de fazer minha análise! Quando recebo o resultado?');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-green-600 rounded-2xl p-12 text-center">
          <div className="inline-block bg-green-600/20 border-2 border-green-600 rounded-full p-6 mb-6">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Pagamento <span className="text-green-500">Confirmado!</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Sua análise está sendo processada agora mesmo
          </p>

          <div className="bg-gray-800/50 rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold mb-6">O que acontece agora?</h2>

            <div className="space-y-6 text-left">
              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 border border-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-bold mb-1">Processamento (2-3 minutos)</h3>
                  <p className="text-gray-400 text-sm">
                    Nosso sistema está analisando seus dados em 47 pontos críticos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 border border-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-bold mb-1">Geração do Relatório (5-7 minutos)</h3>
                  <p className="text-gray-400 text-sm">
                    Criação do seu PDF personalizado com todas as irregularidades encontradas
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-red-600/20 border border-red-600 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-bold mb-1">Entrega (até 10 minutos)</h3>
                  <p className="text-gray-400 text-sm">
                    Você receberá por e-mail e WhatsApp seu relatório completo
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={handleWhatsApp}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Falar no WhatsApp
            </button>

            <button className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              Verificar E-mail
            </button>
          </div>

          {plan === 'protecao' && (
            <div className="bg-yellow-500/10 border border-yellow-500 rounded-lg p-6 mb-6">
              <h3 className="font-bold text-yellow-500 mb-2 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Bônus Liberados!
              </h3>
              <p className="text-sm text-gray-300">
                Você também receberá por e-mail todos os bônus exclusivos do plano Proteção Total
              </p>
            </div>
          )}

          <div className="text-sm text-gray-400 space-y-2">
            <p>
              Não recebeu? Verifique sua caixa de spam ou entre em contato via WhatsApp
            </p>
            <p className="font-medium text-white">
              ID da Análise: {leadId?.slice(0, 8).toUpperCase()}
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Dúvidas? Estamos disponíveis 24/7 via WhatsApp
          </p>
        </div>
      </div>
    </div>
  );
}
