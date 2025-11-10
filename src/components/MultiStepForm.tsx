import { useState, useEffect } from 'react';
import { ChevronRight, Check, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';

interface FormData {
  nome: string;
  whatsapp: string;
  email: string;
  administradora: string;
  valor_credito: string;
  situacao: string;
}

interface MultiStepFormProps {
  onComplete: (leadId: string) => void;
}

export default function MultiStepForm({ onComplete }: MultiStepFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [leadId, setLeadId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem('form_data');
    return saved ? JSON.parse(saved) : {
      nome: '',
      whatsapp: '',
      email: '',
      administradora: '',
      valor_credito: '',
      situacao: '',
    };
  });

  useEffect(() => {
    localStorage.setItem('form_data', JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    if (step === 1) {
      trackEvent('form_start');
    }
  }, []);

  const maskPhone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/g, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .slice(0, 15);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: field === 'whatsapp' ? maskPhone(value) : value,
    }));
  };

  const savePartial = async (etapa: number) => {
    try {
      const dataToSave = {
        nome: formData.nome,
        whatsapp: formData.whatsapp,
        email: formData.email || null,
        administradora: etapa >= 2 ? formData.administradora : null,
        valor_credito: etapa >= 2 && formData.valor_credito ? parseFloat(formData.valor_credito) : null,
        situacao: etapa >= 2 ? formData.situacao : null,
        etapa_formulario: etapa,
      };

      if (leadId) {
        const { error } = await supabase
          .from('leads')
          .update(dataToSave)
          .eq('id', leadId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from('leads')
          .insert(dataToSave)
          .select()
          .single();

        if (error) throw error;
        if (data) setLeadId(data.id);
      }

      await trackEvent('form_step', { step: etapa }, leadId || undefined);
    } catch (error) {
      console.error('Error saving partial data:', error);
    }
  };

  const handleNext = async () => {
    if (step === 1 && (!formData.nome || !formData.whatsapp)) {
      alert('Por favor, preencha nome e WhatsApp');
      return;
    }

    if (step === 2 && (!formData.administradora || !formData.situacao)) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    await savePartial(step);

    if (step < 3) {
      setStep(step + 1);
    } else {
      await handleComplete();
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      await savePartial(3);
      await trackEvent('form_complete', {}, leadId || undefined);
      localStorage.removeItem('form_data');
      if (leadId) {
        onComplete(leadId);
      }
    } catch (error) {
      console.error('Error completing form:', error);
      alert('Erro ao finalizar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-2xl p-8 shadow-2xl">
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                s < step ? 'bg-green-600 text-white' :
                s === step ? 'bg-red-600 text-white' :
                'bg-gray-700 text-gray-400'
              }`}>
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div className={`flex-1 h-1 mx-2 rounded transition-all ${
                  s < step ? 'bg-green-600' : 'bg-gray-700'
                }`} />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm">
          Etapa {step} de 3
        </p>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white mb-6">Dados Básicos</h3>

          <div>
            <label htmlFor="nome" className="block text-sm font-medium text-gray-300 mb-2">
              Nome Completo *
            </label>
            <input
              type="text"
              id="nome"
              value={formData.nome}
              onChange={(e) => handleChange('nome', e.target.value)}
              placeholder="Como você se chama?"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-300 mb-2">
              WhatsApp *
            </label>
            <input
              type="tel"
              id="whatsapp"
              value={formData.whatsapp}
              onChange={(e) => handleChange('whatsapp', e.target.value)}
              placeholder="(11) 99999-9999"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              E-mail (opcional)
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="seu@email.com"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            />
          </div>

          <div className="bg-red-600/10 border border-red-600/30 rounded-lg p-4 mt-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" defaultChecked className="mt-1" />
              <span className="text-xs text-gray-300">
                Aceito receber a análise e comunicações via WhatsApp. Dados protegidos conforme LGPD.
              </span>
            </label>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white mb-6">Dados do Consórcio</h3>

          <div>
            <label htmlFor="administradora" className="block text-sm font-medium text-gray-300 mb-2">
              Administradora *
            </label>
            <select
              id="administradora"
              value={formData.administradora}
              onChange={(e) => handleChange('administradora', e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            >
              <option value="">Selecione...</option>
              <option value="Embracon">Embracon</option>
              <option value="Rodobens">Rodobens</option>
              <option value="Contempla">Contempla</option>
              <option value="Magazine Luiza">Magazine Luiza</option>
              <option value="Banco do Brasil">Banco do Brasil</option>
              <option value="Caixa">Caixa</option>
              <option value="Outra">Outra</option>
            </select>
          </div>

          <div>
            <label htmlFor="valor_credito" className="block text-sm font-medium text-gray-300 mb-2">
              Valor do Crédito (R$)
            </label>
            <input
              type="number"
              id="valor_credito"
              value={formData.valor_credito}
              onChange={(e) => handleChange('valor_credito', e.target.value)}
              placeholder="Ex: 50000"
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="situacao" className="block text-sm font-medium text-gray-300 mb-2">
              Situação Atual *
            </label>
            <select
              id="situacao"
              value={formData.situacao}
              onChange={(e) => handleChange('situacao', e.target.value)}
              className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition-colors"
            >
              <option value="">Selecione...</option>
              <option value="contemplado">Contemplado</option>
              <option value="em_dia">Em dia com pagamentos</option>
              <option value="atraso">Com parcelas em atraso</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-white mb-6">Revisão Final</h3>

          <div className="space-y-3 bg-gray-800/30 rounded-lg p-6">
            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span className="text-gray-400">Nome:</span>
              <span className="text-white font-medium">{formData.nome}</span>
            </div>
            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span className="text-gray-400">WhatsApp:</span>
              <span className="text-white font-medium">{formData.whatsapp}</span>
            </div>
            <div className="flex justify-between border-b border-gray-700 pb-2">
              <span className="text-gray-400">Administradora:</span>
              <span className="text-white font-medium">{formData.administradora}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Situação:</span>
              <span className="text-white font-medium capitalize">{formData.situacao.replace('_', ' ')}</span>
            </div>
          </div>

          <div className="bg-green-600/10 border border-green-600/30 rounded-lg p-4">
            <p className="text-sm text-green-400 text-center">
              ✓ Seus dados estão seguros e protegidos
            </p>
          </div>
        </div>
      )}

      <button
        onClick={handleNext}
        disabled={loading}
        className="w-full mt-6 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Processando...
          </>
        ) : step === 3 ? (
          <>Confirmar e Continuar →</>
        ) : (
          <>
            Próxima Etapa
            <ChevronRight className="w-5 h-5" />
          </>
        )}
      </button>

      {step > 1 && (
        <button
          onClick={() => setStep(step - 1)}
          className="w-full mt-3 text-gray-400 hover:text-white transition-colors text-sm"
        >
          ← Voltar
        </button>
      )}
    </div>
  );
}
