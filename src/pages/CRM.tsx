import { useState, useEffect } from 'react';
import { Search, Download, MessageCircle, Edit2, Trash2, Filter, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { supabase, Lead } from '../lib/supabase';

export default function CRM() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [prioridadeFilter, setPrioridadeFilter] = useState<string>('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  const [stats, setStats] = useState({
    total: 0,
    novos: 0,
    contatados: 0,
    convertidos: 0,
    taxa_conversao: 0,
    receita_total: 0,
  });

  useEffect(() => {
    loadLeads();
  }, []);

  useEffect(() => {
    filterLeads();
  }, [leads, searchTerm, statusFilter, prioridadeFilter]);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setLeads(data);
        calculateStats(data);
      }
    } catch (error) {
      console.error('Error loading leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (data: Lead[]) => {
    const total = data.length;
    const novos = data.filter(l => l.status === 'novo').length;
    const contatados = data.filter(l => l.status === 'contatado').length;
    const convertidos = data.filter(l => l.status === 'convertido').length;
    const taxa_conversao = total > 0 ? (convertidos / total) * 100 : 0;
    const receita_total = data
      .filter(l => l.valor_pago)
      .reduce((sum, l) => sum + (l.valor_pago || 0), 0);

    setStats({
      total,
      novos,
      contatados,
      convertidos,
      taxa_conversao,
      receita_total,
    });
  };

  const filterLeads = () => {
    let filtered = [...leads];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        l =>
          l.nome.toLowerCase().includes(term) ||
          l.whatsapp.includes(term) ||
          l.email?.toLowerCase().includes(term) ||
          l.administradora?.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(l => l.status === statusFilter);
    }

    if (prioridadeFilter !== 'all') {
      filtered = filtered.filter(l => l.prioridade === prioridadeFilter);
    }

    setFilteredLeads(filtered);
    setPage(1);
  };

  const updateLeadStatus = async (id: string, status: Lead['status']) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ status })
        .eq('id', id);

      if (error) throw error;
      await loadLeads();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const updateLeadPriority = async (id: string, prioridade: Lead['prioridade']) => {
    try {
      const { error } = await supabase
        .from('leads')
        .update({ prioridade })
        .eq('id', id);

      if (error) throw error;
      await loadLeads();
    } catch (error) {
      console.error('Error updating priority:', error);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este lead?')) return;

    try {
      const { error } = await supabase.from('leads').delete().eq('id', id);

      if (error) throw error;
      await loadLeads();
    } catch (error) {
      console.error('Error deleting lead:', error);
    }
  };

  const exportToCSV = () => {
    const headers = [
      'Nome',
      'WhatsApp',
      'Email',
      'Administradora',
      'Valor Crédito',
      'Situação',
      'Status',
      'Prioridade',
      'Valor Pago',
      'Data Criação'
    ];

    const rows = filteredLeads.map(l => [
      l.nome,
      l.whatsapp,
      l.email || '',
      l.administradora || '',
      l.valor_credito || '',
      l.situacao || '',
      l.status,
      l.prioridade,
      l.valor_pago || '',
      new Date(l.created_at).toLocaleDateString('pt-BR')
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `leads_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const handleWhatsApp = (whatsapp: string, nome: string) => {
    const message = encodeURIComponent(`Olá ${nome}! Aqui é do Detetive de Consórcios.`);
    const number = whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/55${number}?text=${message}`, '_blank');
  };

  const paginatedLeads = filteredLeads.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);

  const getStatusColor = (status: string) => {
    const colors = {
      novo: 'bg-blue-600/20 text-blue-400 border-blue-600',
      contatado: 'bg-yellow-600/20 text-yellow-400 border-yellow-600',
      convertido: 'bg-green-600/20 text-green-400 border-green-600',
      perdido: 'bg-red-600/20 text-red-400 border-red-600',
    };
    return colors[status as keyof typeof colors] || colors.novo;
  };

  const getPriorityColor = (prioridade: string) => {
    const colors = {
      alta: 'bg-red-600/20 text-red-400 border-red-600',
      media: 'bg-yellow-600/20 text-yellow-400 border-yellow-600',
      baixa: 'bg-gray-600/20 text-gray-400 border-gray-600',
    };
    return colors[prioridade as keyof typeof colors] || colors.media;
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Micro-CRM</h1>
            <p className="text-gray-400">Gestão de Leads e Conversões</p>
          </div>

          <button
            onClick={exportToCSV}
            className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-all flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Exportar CSV
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-900 to-black border border-blue-600/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-10 h-10 text-blue-500" />
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{stats.total}</p>
                <p className="text-sm text-gray-400">Total de Leads</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {stats.novos} novos | {stats.contatados} contatados
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-green-600/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-10 h-10 text-green-500" />
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{stats.convertidos}</p>
                <p className="text-sm text-gray-400">Convertidos</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Meta: +{Math.ceil(stats.total * 0.15 - stats.convertidos)} para 15%
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-yellow-600/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-10 h-10 text-yellow-500" />
              <div className="text-right">
                <p className="text-3xl font-bold text-white">{stats.taxa_conversao.toFixed(1)}%</p>
                <p className="text-sm text-gray-400">Taxa de Conversão</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {stats.taxa_conversao >= 10 ? 'Excelente!' : 'Pode melhorar'}
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-red-600/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-10 h-10 text-red-500" />
              <div className="text-right">
                <p className="text-3xl font-bold text-white">
                  R$ {stats.receita_total.toFixed(2)}
                </p>
                <p className="text-sm text-gray-400">Receita Total</p>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              Ticket médio: R$ {stats.convertidos > 0 ? (stats.receita_total / stats.convertidos).toFixed(2) : '0.00'}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <h2 className="text-xl font-bold">Filtros</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar por nome, WhatsApp, email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800/50 border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none"
            >
              <option value="all">Todos os Status</option>
              <option value="novo">Novo</option>
              <option value="contatado">Contatado</option>
              <option value="convertido">Convertido</option>
              <option value="perdido">Perdido</option>
            </select>

            <select
              value={prioridadeFilter}
              onChange={(e) => setPrioridadeFilter(e.target.value)}
              className="bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none"
            >
              <option value="all">Todas Prioridades</option>
              <option value="alta">Alta</option>
              <option value="media">Média</option>
              <option value="baixa">Baixa</option>
            </select>

            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setPrioridadeFilter('all');
              }}
              className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-medium px-6 py-3 rounded-lg transition-all"
            >
              Limpar Filtros
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-gray-400">Carregando leads...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Nenhum lead encontrado</p>
          </div>
        ) : (
          <>
            <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-800/50 border-b border-gray-700">
                    <tr>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Nome</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Contato</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Administradora</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Status</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Prioridade</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Valor</th>
                      <th className="text-left px-6 py-4 text-sm font-medium text-gray-400">Data</th>
                      <th className="text-right px-6 py-4 text-sm font-medium text-gray-400">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {paginatedLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-gray-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-medium text-white">{lead.nome}</p>
                          <p className="text-xs text-gray-500">Etapa {lead.etapa_formulario}/3</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-300">{lead.whatsapp}</p>
                          {lead.email && (
                            <p className="text-xs text-gray-500">{lead.email}</p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-300">
                            {lead.administradora || '-'}
                          </p>
                          {lead.situacao && (
                            <p className="text-xs text-gray-500 capitalize">
                              {lead.situacao.replace('_', ' ')}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={lead.status}
                            onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                            className={`text-xs font-medium px-3 py-1 rounded-full border cursor-pointer ${getStatusColor(lead.status)}`}
                          >
                            <option value="novo">Novo</option>
                            <option value="contatado">Contatado</option>
                            <option value="convertido">Convertido</option>
                            <option value="perdido">Perdido</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={lead.prioridade}
                            onChange={(e) => updateLeadPriority(lead.id, e.target.value as Lead['prioridade'])}
                            className={`text-xs font-medium px-3 py-1 rounded-full border cursor-pointer ${getPriorityColor(lead.prioridade)}`}
                          >
                            <option value="alta">Alta</option>
                            <option value="media">Média</option>
                            <option value="baixa">Baixa</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-green-400">
                            {lead.valor_pago ? `R$ ${lead.valor_pago.toFixed(2)}` : '-'}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-300">
                            {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(lead.created_at).toLocaleTimeString('pt-BR', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleWhatsApp(lead.whatsapp, lead.nome)}
                              className="p-2 bg-green-600/20 hover:bg-green-600/40 border border-green-600 rounded-lg transition-colors"
                              title="WhatsApp"
                            >
                              <MessageCircle className="w-4 h-4 text-green-400" />
                            </button>
                            <button
                              onClick={() => alert('Funcionalidade de edição em desenvolvimento')}
                              className="p-2 bg-blue-600/20 hover:bg-blue-600/40 border border-blue-600 rounded-lg transition-colors"
                              title="Editar"
                            >
                              <Edit2 className="w-4 h-4 text-blue-400" />
                            </button>
                            <button
                              onClick={() => deleteLead(lead.id)}
                              className="p-2 bg-red-600/20 hover:bg-red-600/40 border border-red-600 rounded-lg transition-colors"
                              title="Excluir"
                            >
                              <Trash2 className="w-4 h-4 text-red-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-gray-400">
                  Mostrando {(page - 1) * itemsPerPage + 1} a{' '}
                  {Math.min(page * itemsPerPage, filteredLeads.length)} de {filteredLeads.length} leads
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 border border-gray-700 rounded-lg transition-all"
                  >
                    Anterior
                  </button>

                  {[...Array(totalPages)].map((_, i) => {
                    const pageNum = i + 1;
                    if (
                      pageNum === 1 ||
                      pageNum === totalPages ||
                      (pageNum >= page - 1 && pageNum <= page + 1)
                    ) {
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-4 py-2 border border-gray-700 rounded-lg transition-all ${
                            page === pageNum
                              ? 'bg-red-600 text-white'
                              : 'bg-gray-800 hover:bg-gray-700'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    } else if (pageNum === page - 2 || pageNum === page + 2) {
                      return <span key={pageNum} className="px-2 py-2">...</span>;
                    }
                    return null;
                  })}

                  <button
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-900 disabled:text-gray-600 border border-gray-700 rounded-lg transition-all"
                  >
                    Próximo
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
