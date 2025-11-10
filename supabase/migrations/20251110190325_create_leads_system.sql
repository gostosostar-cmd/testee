/*
  # Detetive de Consórcios - Sistema de Leads e CRM

  ## Visão Geral
  Sistema completo para captura, enriquecimento e gestão de leads do funil de conversão.

  ## 1. Novas Tabelas
  
  ### `leads`
  Tabela principal para armazenar todos os leads capturados.
  - `id` (uuid, PK): Identificador único do lead
  - `nome` (text): Nome completo do cliente
  - `whatsapp` (text): Número de WhatsApp com DDD
  - `email` (text, nullable): Email do lead
  - `administradora` (text, nullable): Nome da administradora do consórcio
  - `valor_credito` (numeric, nullable): Valor do crédito do consórcio
  - `situacao` (text, nullable): contemplado|em_dia|atraso|cancelado
  - `arquivo_url` (text, nullable): URL do extrato/contrato enviado
  - `status` (text): novo|contatado|convertido|perdido
  - `prioridade` (text): alta|media|baixa
  - `origem_utm` (text, nullable): Origem da campanha
  - `notas` (text, nullable): Observações do atendimento
  - `etapa_formulario` (int): 1|2|3 - última etapa completada
  - `valor_pago` (numeric, nullable): R$ 12,90 quando converter
  - `created_at` (timestamptz): Data de criação
  - `updated_at` (timestamptz): Data de última atualização
  - `converted_at` (timestamptz, nullable): Data da conversão

  ### `eventos`
  Tabela para tracking de eventos e funil.
  - `id` (uuid, PK): Identificador único do evento
  - `lead_id` (uuid, FK): Referência ao lead
  - `tipo_evento` (text): page_view|form_start|form_step|form_complete|purchase|whatsapp_click
  - `dados` (jsonb): Dados adicionais do evento (UTM, página, etc)
  - `created_at` (timestamptz): Timestamp do evento

  ## 2. Segurança (RLS)
  - RLS habilitado em todas as tabelas
  - Políticas permitem acesso público para INSERT (captura de leads)
  - Políticas restritivas para SELECT/UPDATE/DELETE (apenas autenticados)

  ## 3. Índices
  - Índice em `leads.status` para filtros rápidos
  - Índice em `leads.created_at` para ordenação temporal
  - Índice em `eventos.lead_id` para queries de funil
  - Índice em `eventos.tipo_evento` para analytics

  ## 4. Triggers
  - Auto-atualização de `updated_at` em modificações
*/

-- Criar tabela de leads
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  whatsapp text NOT NULL,
  email text,
  administradora text,
  valor_credito numeric,
  situacao text CHECK (situacao IN ('contemplado', 'em_dia', 'atraso', 'cancelado')),
  arquivo_url text,
  status text NOT NULL DEFAULT 'novo' CHECK (status IN ('novo', 'contatado', 'convertido', 'perdido')),
  prioridade text NOT NULL DEFAULT 'media' CHECK (prioridade IN ('alta', 'media', 'baixa')),
  origem_utm text,
  notas text,
  etapa_formulario int NOT NULL DEFAULT 1 CHECK (etapa_formulario BETWEEN 1 AND 3),
  valor_pago numeric,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  converted_at timestamptz
);

-- Criar tabela de eventos
CREATE TABLE IF NOT EXISTS eventos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE CASCADE,
  tipo_evento text NOT NULL CHECK (tipo_evento IN ('page_view', 'form_start', 'form_step', 'form_complete', 'purchase', 'whatsapp_click')),
  dados jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Criar índices para performance
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_prioridade ON leads(prioridade);
CREATE INDEX IF NOT EXISTS idx_eventos_lead_id ON eventos(lead_id);
CREATE INDEX IF NOT EXISTS idx_eventos_tipo ON eventos(tipo_evento);
CREATE INDEX IF NOT EXISTS idx_eventos_created_at ON eventos(created_at DESC);

-- Trigger para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER leads_updated_at
  BEFORE UPDATE ON leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

-- Habilitar RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos ENABLE ROW LEVEL SECURITY;

-- Políticas para LEADS
-- Permitir INSERT público (captura de leads da landing page)
CREATE POLICY "Público pode criar leads"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

-- Permitir SELECT apenas para usuários autenticados
CREATE POLICY "Autenticados podem ler leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

-- Permitir UPDATE apenas para usuários autenticados
CREATE POLICY "Autenticados podem atualizar leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Permitir DELETE apenas para usuários autenticados
CREATE POLICY "Autenticados podem deletar leads"
  ON leads FOR DELETE
  TO authenticated
  USING (true);

-- Políticas para EVENTOS
-- Permitir INSERT público (tracking de eventos)
CREATE POLICY "Público pode criar eventos"
  ON eventos FOR INSERT
  TO anon
  WITH CHECK (true);

-- Permitir SELECT apenas para usuários autenticados
CREATE POLICY "Autenticados podem ler eventos"
  ON eventos FOR SELECT
  TO authenticated
  USING (true);

-- Permitir DELETE apenas para usuários autenticados
CREATE POLICY "Autenticados podem deletar eventos"
  ON eventos FOR DELETE
  TO authenticated
  USING (true);