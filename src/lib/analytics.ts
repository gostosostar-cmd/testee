import { supabase } from './supabase';

export const trackEvent = async (
  tipo_evento: 'page_view' | 'form_start' | 'form_step' | 'form_complete' | 'purchase' | 'whatsapp_click',
  dados: Record<string, unknown> = {},
  lead_id?: string
) => {
  try {
    const { error } = await supabase.from('eventos').insert({
      lead_id,
      tipo_evento,
      dados: {
        ...dados,
        url: window.location.href,
        timestamp: new Date().toISOString(),
      },
    });

    if (error) {
      console.error('Error tracking event:', error);
    }
  } catch (err) {
    console.error('Failed to track event:', err);
  }
};

export const getUTMParams = (): Record<string, string> => {
  const params = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};

  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(key => {
    const value = params.get(key);
    if (value) utm[key] = value;
  });

  return utm;
};
