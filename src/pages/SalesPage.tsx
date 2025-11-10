import { useState, useEffect } from 'react';
import { Check, X, Shield, AlertCircle, Gift, Lock, Zap } from 'lucide-react';
import Timer from '../components/Timer';
import { supabase } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';
import { useNavigate, useSearchParams } from '../router';

export default function SalesPage() {
  const [selectedPlan, setSelectedPlan] = useState<'descoberta' | 'protecao'>('descoberta');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const searchParams = useSearchParams();
  const leadId = searchParams.get('leadId');

  useEffect(() => {
    trackEvent('page_view', { page: 'sales' }, leadId || undefined);
  }, [leadId]);

  const handlePurchase = async () => {
    if (!leadId) {
      alert('Erro: ID do lead não encontrado');
      return;
    }

    setLoading(true);
    try {
      const valorPago = selectedPlan === 'descoberta' ? 12.90 : 49.90;

      const { error } = await supabase
        .from('leads')
        .update({
          status: 'convertido',
          valor_pago: valorPago,
          converted_at: new Date().toISOString(),
        })
        .eq('id', leadId);

      if (error) throw error;

      await trackEvent('purchase', { plan: selectedPlan, value: valorPago }, leadId);

      navigate('/obrigado', { leadId, plan: selectedPlan });
    } catch (error) {
      console.error('Error processing purchase:', error);
      alert('Erro ao processar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600" />
            <div>
              <h1 className="text-xl font-bold">Detetive de Consórcios</h1>
              <p className="text-xs text-gray-400">Escolha Seu Plano</p>
            </div>
          </div>
          <Timer initialMinutes={15} />
        </div>
      </header>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-red-600/20 border border-red-600 rounded-full px-4 py-2 mb-6">
              <span className="text-red-400 text-sm font-medium">OFERTA EXCLUSIVA</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Seus Dados Foram <span className="text-red-600">Recebidos</span>
            </h1>
            <p className="text-xl text-gray-300 mb-4">
              Agora escolha o nível de análise que deseja receber
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div
              onClick={() => setSelectedPlan('protecao')}
              className={`relative bg-gradient-to-br from-gray-900 to-black border-2 rounded-2xl p-8 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedPlan === 'protecao' ? 'border-yellow-500 shadow-2xl shadow-yellow-500/20' : 'border-gray-700'
              }`}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-6 py-2 rounded-full font-bold text-sm">
                MELHOR VALOR
              </div>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Proteção Total</h3>
                <p className="text-gray-400 text-sm mb-6">Análise completa + acompanhamento</p>

                <div className="mb-4">
                  <p className="text-gray-500 line-through text-2xl">R$ 297,00</p>
                  <p className="text-5xl font-bold text-yellow-500 mb-1">R$ 49,90</p>
                  <p className="text-green-400 font-bold">Economize R$ 247,10 (83%)</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  'Análise completa de 47 pontos',
                  'Relatório detalhado em PDF',
                  'Cálculo exato de valores recuperáveis',
                  'Modelo de reclamação pronto',
                  'Suporte prioritário via WhatsApp',
                  'Acompanhamento por 30 dias',
                  'Consultoria sobre próximos passos',
                  'Atualização se houver mudanças'
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-400 text-sm text-center font-medium">
                  Valor real de R$ 297. Hoje apenas R$ 49,90
                </p>
              </div>
            </div>

            <div
              onClick={() => setSelectedPlan('descoberta')}
              className={`relative bg-gradient-to-br from-gray-900 to-black border-2 rounded-2xl p-8 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                selectedPlan === 'descoberta' ? 'border-red-600 shadow-2xl shadow-red-600/20' : 'border-gray-700'
              }`}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">Descoberta Rápida</h3>
                <p className="text-gray-400 text-sm mb-6">Análise básica essencial</p>

                <div className="mb-4">
                  <p className="text-gray-500 line-through text-2xl">R$ 129,00</p>
                  <p className="text-5xl font-bold text-red-500 mb-1">R$ 12,90</p>
                  <p className="text-green-400 font-bold">Economize R$ 116,10 (90%)</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {[
                  { text: 'Análise completa de 47 pontos', included: true },
                  { text: 'Relatório detalhado em PDF', included: true },
                  { text: 'Cálculo exato de valores recuperáveis', included: true },
                  { text: 'Modelo de reclamação pronto', included: false },
                  { text: 'Suporte prioritário via WhatsApp', included: false },
                  { text: 'Acompanhamento por 30 dias', included: false },
                  { text: 'Consultoria sobre próximos passos', included: false },
                  { text: 'Atualização se houver mudanças', included: false }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={feature.included ? 'text-gray-300' : 'text-gray-600'}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-red-600/10 border border-red-600/30 rounded-lg p-4">
                <p className="text-red-400 text-sm text-center font-medium">
                  Ideal para descobrir irregularidades básicas
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-green-600 rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4">
              <Shield className="w-12 h-12 text-green-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold text-green-500 mb-2">
                  Garantia Incondicional de 7 Dias
                </h3>
                <p className="text-gray-300 text-lg mb-4">
                  Se você não ficar 100% satisfeito com a análise, devolvemos todo seu dinheiro.
                  Sem perguntas, sem burocracia.
                </p>
                <p className="text-gray-400">
                  Você não tem absolutamente nada a perder. O risco é todo nosso.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-950/30 to-orange-950/30 border border-red-600 rounded-2xl p-8 mb-8">
            <div className="flex items-start gap-4">
              <Gift className="w-12 h-12 text-red-500 flex-shrink-0" />
              <div>
                <h3 className="text-2xl font-bold mb-4">Bônus Exclusivos (Valor: R$ 197)</h3>
                <div className="space-y-3">
                  {[
                    'Checklist de Auditoria em PDF (R$ 47)',
                    'Modelo de Mensagem para Administradora (R$ 67)',
                    'Simulador de Valores Recuperáveis (R$ 83)',
                    'Acesso ao Grupo VIP de Consorciados'
                  ].map((bonus, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-500" />
                      <span className="text-gray-300">{bonus}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handlePurchase}
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-6 rounded-lg text-xl transition-all duration-300 transform hover:scale-[1.02] shadow-2xl shadow-red-600/30 mb-4"
          >
            {loading ? (
              'Processando...'
            ) : selectedPlan === 'descoberta' ? (
              'Garantir Análise por R$ 12,90 →'
            ) : (
              'Garantir Proteção Total por R$ 49,90 →'
            )}
          </button>

          <div className="flex items-center justify-center gap-6 flex-wrap text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              Pagamento Seguro
            </span>
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              Dados Criptografados
            </span>
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Acesso Imediato
            </span>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: AlertCircle,
                title: 'Por que tão barato?',
                text: 'Queremos que todos tenham acesso à proteção. Nosso sistema automatizado permite preços baixos.'
              },
              {
                icon: Shield,
                title: 'É seguro?',
                text: 'Sim. Usamos criptografia bancária e seguimos todas as normas da LGPD para proteger seus dados.'
              },
              {
                icon: Zap,
                title: 'Quando recebo?',
                text: 'Imediatamente após a confirmação do pagamento. Análise entregue em até 10 minutos.'
              }
            ].map((item, i) => (
              <div key={i} className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
                <item.icon className="w-8 h-8 text-red-500 mb-3" />
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-gray-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
