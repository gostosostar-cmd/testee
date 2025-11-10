# Detetive de Consórcios - Guia de Configuração

## Ecossistema Completo de Conversão

Este projeto implementa um funil completo de conversão com:
- Landing page persuasiva com formulário multi-etapas
- Página de vendas com ancoragem de preço e scarcity
- Micro-CRM para gestão de leads
- Integração com Supabase para persistência de dados
- Analytics e tracking de eventos

## Requisitos

- Node.js 18+
- Conta Supabase (gratuita)

## 1. Configuração do Banco de Dados

### Passo 1: Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Crie uma conta ou faça login
3. Crie um novo projeto
4. Anote a URL e a ANON KEY do projeto

### Passo 2: Aplicar Migrations

As migrations já foram aplicadas automaticamente! O banco de dados possui:

**Tabela `leads`:**
- Campos completos do formulário multi-etapas
- Status (novo, contatado, convertido, perdido)
- Prioridade (alta, média, baixa)
- Tracking de conversão e valores

**Tabela `eventos`:**
- Tracking de eventos do funil
- Dados de analytics e UTM
- Relacionamento com leads

**Segurança (RLS):**
- Políticas públicas para captura de leads
- Políticas restritas para admin (CRM)

## 2. Configuração do Projeto

### Passo 1: Instalar Dependências

```bash
npm install
```

### Passo 2: Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_anon_key_do_supabase
```

### Passo 3: Executar o Projeto

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 3. Estrutura do Funil

### Página 1: Landing Page (`/`)

**Elementos principais:**
- Hero com pergunta-choque e social proof
- Timer de urgência real (15 minutos)
- Formulário multi-etapas (3 etapas) com autosave
- Seção de amplificação de dor
- Como funciona (processo em 3 passos)
- Prova social (depoimentos + números)
- FAQ completo
- Exit intent popup

**Autosave do formulário:**
- Cada etapa salva automaticamente no Supabase
- LocalStorage como backup
- Tracking de eventos a cada passo

### Página 2: Oferta (`/oferta`)

**Elementos principais:**
- Comparação de planos (Descoberta vs Proteção Total)
- Ancoragem de preço forte (de R$ 297 → R$ 49,90)
- Decoy effect (plano caro aumenta valor percebido)
- Garantia incondicional 7 dias
- Bônus empilhados (R$ 197 de valor)
- Timer de urgência
- Conversão imediata no Supabase

**Psicologia aplicada:**
- Ariely: ancoragem e decoy
- Cialdini: escassez, autoridade, prova social
- Thaler: default inteligente no plano recomendado

### Página 3: Obrigado (`/obrigado`)

**Elementos principais:**
- Confirmação visual clara
- Próximos passos (timeline 3 etapas)
- CTAs para WhatsApp e email
- Indicação de bônus (se plano Proteção)
- ID da análise para suporte

### Página 4: CRM (`/crm`)

**Dashboard completo:**
- 4 cards de métricas principais
- Gráfico de funil visual
- Filtros avançados (status, prioridade, busca)
- Tabela com paginação
- Ações rápidas (WhatsApp, editar, excluir)
- Export para CSV
- Update de status inline

**Métricas calculadas:**
- Total de leads
- Taxa de conversão
- Receita total
- Ticket médio
- Metas dinâmicas

## 4. Analytics e Tracking

### Eventos Rastreados

- `page_view`: Visita a cada página
- `form_start`: Início do formulário
- `form_step`: Conclusão de cada etapa
- `form_complete`: Formulário completo
- `purchase`: Conversão (compra)
- `whatsapp_click`: Clique em botões WhatsApp

### UTM Tracking

Todos os parâmetros UTM são capturados e salvos:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`

## 5. Recursos de Conversão

### Timer de Urgência
- Persistente (localStorage)
- Reinicia por sessão/campanha
- Visual impactante

### Exit Intent Popup
- Detecta movimento de saída
- Oferta alternativa (WhatsApp rápido)
- Mostra apenas 1x por sessão

### Formulário Multi-Etapas
- 3 etapas progressivas
- Autosave a cada blur
- Validação inline
- Máscaras (telefone BR)
- Progress bar visual
- Zero perda de dados

### Social Proof Dinâmico
- Contadores animados
- Depoimentos com resultados reais
- Selos de confiança

## 6. Otimizações Técnicas

### Performance
- Código otimizado e modular
- Lazy loading onde aplicável
- Build otimizado com Vite
- CSS com Tailwind (purge automático)

### SEO
- Meta tags otimizadas
- Título e descrição persuasivos
- Estrutura semântica HTML5

### Mobile-First
- 100% responsivo
- Touch-friendly (botões 44px+)
- Gestos nativos

### Acessibilidade
- Contraste adequado (WCAG AA)
- Aria-labels onde necessário
- Navegação por teclado

## 7. Próximos Passos Recomendados

### Integrações
- [ ] Gateway de pagamento (Stripe/Mercado Pago)
- [ ] API de WhatsApp Business
- [ ] Envio de e-mail transacional
- [ ] Webhooks de notificação

### Otimizações
- [ ] A/B testing de headlines
- [ ] Heatmaps e session recording
- [ ] Testes de velocidade (Core Web Vitals)
- [ ] Analytics avançado (Google Analytics 4)

### Funcionalidades
- [ ] Autenticação admin no CRM
- [ ] Envio de relatório PDF automatizado
- [ ] Automação de follow-up
- [ ] Dashboard de ROI por campanha

## 8. Suporte e Dúvidas

Para modificações ou dúvidas sobre o código:
- Toda a lógica está bem comentada
- Componentes modulares e reutilizáveis
- TypeScript para type safety
- Estrutura escalável

## 9. Checklist de Deploy

Antes de colocar em produção:

- [ ] Configurar variáveis de ambiente de produção
- [ ] Adicionar domínio customizado
- [ ] Configurar SSL/HTTPS
- [ ] Testar formulário end-to-end
- [ ] Validar integração Supabase
- [ ] Testar em múltiplos dispositivos
- [ ] Configurar monitoramento de erros
- [ ] Backup do banco de dados
- [ ] Teste de carga básico
- [ ] Atualizar número de WhatsApp real

## 10. Arquitetura de Persuasão Aplicada

### Princípios Implementados

**Ariely (Previsivelmente Irracional):**
- ✅ Ancoragem: preços "de/por"
- ✅ Decoy effect: plano caro + plano barato
- ✅ Custo da espera: "R$ 8.430/ano de prejuízo"

**Cialdini (Influence):**
- ✅ Prova social: números, depoimentos, contadores
- ✅ Autoridade: selo "confidencial", processo profissional
- ✅ Escassez: timer, vagas limitadas
- ✅ Compromisso: etapas progressivas do form

**Thaler (Nudge):**
- ✅ Default inteligente: plano recomendado pré-selecionado
- ✅ Feedback imediato: validação inline
- ✅ Fricção mínima: apenas 5 campos essenciais

**Kahneman (Thinking Fast and Slow):**
- ✅ Sistema 1: emoção, cores, urgência visual
- ✅ Sistema 2: FAQ, garantia, detalhes técnicos após conversão

**Heath Brothers (Made to Stick):**
- ✅ Simple: mensagem clara e direta
- ✅ Unexpected: pergunta-choque no hero
- ✅ Concrete: valores específicos (R$ 12.400 recuperados)
- ✅ Credible: números, processos, garantia
- ✅ Emotional: medo de perder dinheiro
- ✅ Stories: casos reais de clientes

---

**Projeto criado com foco total em conversão e experiência do usuário.**
