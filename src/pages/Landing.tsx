import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, TrendingUp, Lock, Clock, Users, Award } from 'lucide-react';
import Timer from '../components/Timer';
import MultiStepForm from '../components/MultiStepForm';
import ExitPopup, { useExitIntent } from '../components/ExitPopup';
import { trackEvent } from '../lib/analytics';
import { useNavigate } from '../router';

export default function Landing() {
  const [showExitPopup, setShowExitPopup] = useState(false);
  const navigate = useNavigate();

  useExitIntent(() => setShowExitPopup(true));

  useEffect(() => {
    trackEvent('page_view', { page: 'landing' });
  }, []);

  const handleFormComplete = (leadId: string) => {
    navigate('/oferta', { leadId });
  };

  const handleWhatsAppClick = () => {
    trackEvent('whatsapp_click', { source: 'header' });
    const message = encodeURIComponent('Olá! Quero saber mais sobre a análise de consórcios.');
    window.open(`https://wa.me/5511999999999?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {showExitPopup && <ExitPopup onClose={() => setShowExitPopup(false)} />}

      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-600" />
            <div>
              <h1 className="text-xl font-bold">Detetive de Consórcios</h1>
              <p className="text-xs text-gray-400">Análise Confidencial</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-red-500">15.847</p>
              <p className="text-xs text-gray-400">Análises Realizadas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-500">98%</p>
              <p className="text-xs text-gray-400">Satisfação</p>
            </div>
          </div>

          <Timer initialMinutes={15} />
        </div>
      </header>

      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-600/10 to-transparent" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-700 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-block bg-red-600/20 border border-red-600 rounded-full px-4 py-2 mb-6">
              <span className="text-red-400 text-sm font-medium flex items-center gap-2">
                <Lock className="w-4 h-4" />
                CONFIDENCIAL
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              A administradora do seu consórcio está{' '}
              <span className="text-red-600">pegando seu dinheiro</span>{' '}
              sem você perceber?
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              <span className="text-red-500 font-bold">89% dos consorciados</span> têm irregularidades não detectadas.
              Descubra em 10 minutos com nossa análise confidencial.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Taxas cobradas indevidamente',
                'Cálculos de juros incorretos',
                'Seguros que você não contratou',
                'Valores que podem ser recuperados'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="bg-green-600 hover:bg-green-700 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-600/20 flex items-center gap-2"
              >
                WhatsApp Rápido →
              </button>
              <button
                onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-gray-700 hover:border-red-600 text-white font-bold px-8 py-4 rounded-lg transition-all duration-300"
              >
                Ver Prova Social
              </button>
            </div>
          </div>

          <div id="form">
            <MultiStepForm onComplete={handleFormComplete} />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-red-950/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O Que Você Pode Estar <span className="text-red-600">Perdendo</span>
            </h2>
            <p className="text-xl text-gray-300">
              Veja os problemas mais comuns que encontramos
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: AlertTriangle,
                title: 'Taxas Ocultas',
                description: 'Média de R$ 3.200 cobrados indevidamente por ano',
                color: 'red'
              },
              {
                icon: TrendingUp,
                title: 'Juros Errados',
                description: 'Até 2,5% a mais do que o contratado',
                color: 'orange'
              },
              {
                icon: Shield,
                title: 'Seguros Duplicados',
                description: 'R$ 890/ano em cobranças não autorizadas',
                color: 'yellow'
              }
            ].map((item, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-2xl p-8 hover:border-red-600 transition-all duration-300 transform hover:scale-105">
                <div className={`inline-block bg-${item.color}-600/20 border border-${item.color}-600 rounded-full p-4 mb-4`}>
                  <item.icon className={`w-8 h-8 text-${item.color}-500`} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-300 text-lg">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-red-600/10 border border-red-600/30 rounded-2xl p-8 text-center">
            <p className="text-2xl font-bold text-red-500 mb-2">
              Custo Médio da Espera: R$ 8.430/ano
            </p>
            <p className="text-gray-300">
              Cada mês sem análise pode custar mais de R$ 700 em irregularidades não detectadas
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Como <span className="text-red-600">Funciona</span>
            </h2>
            <p className="text-xl text-gray-300">
              Processo simples em 3 etapas
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Envie Seus Dados',
                description: 'Formulário seguro de 2 minutos. Seus dados são criptografados.',
                icon: Lock
              },
              {
                step: '2',
                title: 'Análise Profunda',
                description: 'Nosso sistema verifica 47 pontos de irregularidades possíveis.',
                icon: Shield
              },
              {
                step: '3',
                title: 'Relatório Completo',
                description: 'Receba seu diagnóstico com valores exatos e próximos passos.',
                icon: CheckCircle
              }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 hover:border-red-600 transition-all duration-300">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center font-bold text-2xl">
                    {item.step}
                  </div>
                  <div className="mt-4 mb-4">
                    <item.icon className="w-12 h-12 text-red-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-300">{item.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-red-600" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-red-950/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O Que Nossos Clientes <span className="text-red-600">Descobriram</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Maria Silva',
                city: 'São Paulo - SP',
                result: 'Recuperou R$ 12.400',
                quote: 'Não fazia ideia que estava pagando taxas duplicadas. A análise mostrou tudo detalhado.'
              },
              {
                name: 'João Santos',
                city: 'Rio de Janeiro - RJ',
                result: 'Economia de R$ 890/mês',
                quote: 'Descobri que o seguro estava sendo cobrado em dobro há 2 anos. Valeu cada centavo.'
              },
              {
                name: 'Ana Costa',
                city: 'Belo Horizonte - MG',
                result: 'R$ 8.200 devolvidos',
                quote: 'Juros calculados errados desde o início. A administradora reconheceu e devolveu tudo.'
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-900 to-black border border-green-600/30 rounded-2xl p-8 hover:border-green-600 transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center text-2xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.city}</p>
                  </div>
                </div>
                <div className="bg-green-600/20 border border-green-600 rounded-lg px-4 py-2 mb-4 inline-block">
                  <p className="text-green-400 font-bold">{testimonial.result}</p>
                </div>
                <p className="text-gray-300 italic">"{testimonial.quote}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-500">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center gap-8 flex-wrap">
            <div className="text-center">
              <Users className="w-12 h-12 text-red-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">15.847</p>
              <p className="text-gray-400">Análises Realizadas</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">R$ 23,4M</p>
              <p className="text-gray-400">Recuperados</p>
            </div>
            <div className="text-center">
              <Clock className="w-12 h-12 text-yellow-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">10min</p>
              <p className="text-gray-400">Tempo Médio</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-black">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Perguntas <span className="text-red-600">Frequentes</span>
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Meus dados estão seguros?',
                a: 'Sim. Usamos criptografia de nível bancário e seguimos rigorosamente a LGPD. Seus dados nunca são compartilhados.'
              },
              {
                q: 'Como funciona a análise?',
                a: 'Nosso sistema verifica 47 pontos críticos em seu contrato: taxas, juros, seguros, cálculos e cláusulas. Tudo automatizado e rápido.'
              },
              {
                q: 'Quanto tempo demora?',
                a: 'A análise completa leva em média 10 minutos. Você recebe o relatório por e-mail e WhatsApp.'
              },
              {
                q: 'E se não encontrar nada?',
                a: 'Garantia de 7 dias. Se não encontrarmos irregularidades, devolvemos 100% do valor sem perguntas.'
              },
              {
                q: 'Posso usar o relatório para reclamar?',
                a: 'Sim! O relatório é completo com valores, cálculos e base legal. Muitos clientes conseguem acordo direto com a administradora.'
              }
            ].map((faq, i) => (
              <details key={i} className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-lg p-6 hover:border-red-600 transition-all cursor-pointer group">
                <summary className="font-bold text-lg cursor-pointer list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-red-600 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-300 mt-4 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-t from-red-950/20 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-red-600 rounded-2xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Descubra Agora se Você Está Sendo{' '}
              <span className="text-red-600">Lesado</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Análise completa por apenas R$ 12,90. Garantia de 7 dias ou seu dinheiro de volta.
            </p>

            <button
              onClick={() => document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold px-12 py-6 rounded-lg text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-red-600/30 inline-block mb-6"
            >
              Quero Descobrir Agora →
            </button>

            <div className="flex items-center justify-center gap-6 flex-wrap text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Dados Seguros
              </span>
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Garantia 7 Dias
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Suporte Imediato
              </span>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          <p>© 2024 Detetive de Consórcios. Todos os direitos reservados.</p>
          <p className="mt-2">CNPJ: 00.000.000/0001-00 | Dados protegidos pela LGPD</p>
        </div>
      </footer>
    </div>
  );
}
