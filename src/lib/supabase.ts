import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase credentials not found in environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Lead = {
  id: string;
  nome: string;
  whatsapp: string;
  email?: string;
  administradora?: string;
  valor_credito?: number;
  situacao?: 'contemplado' | 'em_dia' | 'atraso' | 'cancelado';
  arquivo_url?: string;
  status: 'novo' | 'contatado' | 'convertido' | 'perdido';
  prioridade: 'alta' | 'media' | 'baixa';
  origem_utm?: string;
  notas?: string;
  etapa_formulario: number;
  valor_pago?: number;
  created_at: string;
  updated_at: string;
  converted_at?: string;
};

export type Evento = {
  id: string;
  lead_id?: string;
  tipo_evento: 'page_view' | 'form_start' | 'form_step' | 'form_complete' | 'purchase' | 'whatsapp_click';
  dados: Record<string, unknown>;
  created_at: string;
};
