/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Shield, Users, DollarSign, Clock, CheckCircle2, AlertTriangle, 
  BarChart3, FileSpreadsheet, Layers, Settings, ArrowLeftRight, 
  Plus, Check, Trash2, Sliders, ChevronRight, UserPlus, Sparkles 
} from 'lucide-react';
import { Page, User, Invoice } from '../types';
import { getUsers, getInvoices, saveInvoices, BASE_STICKERS, saveUsers } from '../data/db';

interface AdminDashboardProps {
  currentUser: User;
  onNavigate: (page: Page) => void;
}

export function AdminDashboard({ currentUser, onNavigate }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cobrancas' | 'usuarios' | 'figurinhas' | 'config'>('dashboard');
  
  // Backing state synced with localStorage
  const [invoices, setInvoices] = useState<Invoice[]>(() => getInvoices());
  const [users, setUsers] = useState<User[]>(() => getUsers());
  
  // Filters and Modals
  const [statusFilter, setStatusFilter] = useState<'Todos' | 'Pendente' | 'Pago' | 'Vencido'>('Todos');
  const [showManualModal, setShowManualModal] = useState(false);
  
  // New Manual Invoice form states
  const [newInvoiceUser, setNewInvoiceUser] = useState('');
  const [newInvoiceEmail, setNewInvoiceEmail] = useState('');
  const [newInvoiceValue, setNewInvoiceValue] = useState('5.00');

  // Stats Calculations
  const salesTotal = invoices.filter(i => i.status === 'Pago').reduce((add, cur) => add + cur.value, 0);
  const pendingCount = invoices.filter(i => i.status === 'Pendente').length;
  const paidCount = invoices.filter(i => i.status === 'Pago').length;
  const totalUsers = users.filter(u => u.role === 'comprador').length;

  const handleCreateManualInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInvoiceUser || !newInvoiceEmail) return;

    const newInvoice: Invoice = {
      id: `man-${Math.floor(100000 + Math.random() * 900000)}`,
      userName: newInvoiceUser,
      userEmail: newInvoiceEmail,
      value: parseFloat(newInvoiceValue) || 5.00,
      method: 'PIX',
      status: 'Pendente',
      date: new Date().toLocaleDateString('pt-BR')
    };

    const updated = [newInvoice, ...invoices];
    setInvoices(updated);
    saveInvoices(updated);

    // Also auto-register the user if they don't exist yet to make the sandbox fully robust!
    const userExists = users.find(u => u.email.toLowerCase() === newInvoiceEmail.toLowerCase());
    if (!userExists) {
      const newUser: User = {
        id: `u-${Date.now()}`,
        name: newInvoiceUser,
        email: newInvoiceEmail,
        role: 'comprador',
        createdAt: new Date().toLocaleDateString('pt-BR'),
        stickersCount: 0
      };
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      saveUsers(updatedUsers);
    }

    // Reset Form
    setNewInvoiceUser('');
    setNewInvoiceEmail('');
    setNewInvoiceValue('5.00');
    setShowManualModal(false);
  };

  const handleDeleteInvoice = (id: string) => {
    const filtered = invoices.filter(inv => inv.id !== id);
    setInvoices(filtered);
    saveInvoices(filtered);
  };

  const handleUpdateInvoiceDirect = (id: string, newStatus: 'Pago' | 'Pendente' | 'Vencido') => {
    const updated = invoices.map(inv => inv.id === id ? { ...inv, status: newStatus } : inv);
    setInvoices(updated);
    saveInvoices(updated);
  };

  // 7-day Simple Mock Sales History (SVG Line Chart generator)
  const lineChartData = [
    { label: '29/05', value: 15 },
    { label: '30/05', value: 35 },
    { label: '01/06', value: 10 },
    { label: '02/06', value: 45 },
    { label: '03/06', value: 25 },
    { label: '04/06', value: 55 },
    { label: '05/06', value: salesTotal } // Dynamic with current state!
  ];

  const maxVal = Math.max(...lineChartData.map(d => d.value), 60);

  return (
    <div id="admin-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col lg:flex-row gap-8 text-white text-left font-sans relative">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-soccer-green/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-6">
        
        {/* Admin Card */}
        <div className="glass-panel-gold rounded-2xl p-5 border border-soccer-gold/25 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-soccer-gold/15 flex items-center justify-center text-soccer-gold border border-soccer-gold/20">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-soccer-gold-light font-bold block">PAINEL INTEGRADO</span>
            <h3 className="font-display font-extrabold text-sm text-white">Central Admin</h3>
            <span className="text-white/45 text-[11px] font-mono block truncate">{currentUser.email}</span>
          </div>
        </div>

        {/* Navigation Sidebar List */}
        <nav className="glass-panel rounded-2xl p-2.5 flex flex-col gap-1">
          <button
            id="admin-tab-dash"
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2.5 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'dashboard' 
                ? 'bg-soccer-green text-white font-bold border-l-2 border-soccer-gold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <BarChart3 className="w-4.5 h-4.5 text-soccer-gold" />
            <span>Dashboard Principal</span>
          </button>

          <button
            id="admin-tab-billing"
            onClick={() => setActiveTab('cobrancas')}
            className={`flex items-center gap-2.5 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'cobrancas' 
                ? 'bg-soccer-green text-white font-bold border-l-2 border-soccer-gold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileSpreadsheet className="w-4.5 h-4.5 text-soccer-gold" />
            <span>Cobranças Asaas</span>
          </button>

          <button
            id="admin-tab-users"
            onClick={() => setActiveTab('usuarios')}
            className={`flex items-center gap-2.5 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'usuarios' 
                ? 'bg-soccer-green text-white font-bold border-l-2 border-soccer-gold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Users className="w-4.5 h-4.5 text-soccer-gold" />
            <span>Usuários Registrados</span>
          </button>

          <button
            id="admin-tab-stickers"
            onClick={() => setActiveTab('figurinhas')}
            className={`flex items-center gap-2.5 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'figurinhas' 
                ? 'bg-soccer-green text-white font-bold border-l-2 border-soccer-gold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-4.5 h-4.5 text-soccer-gold" />
            <span>Catálogo Figurinhas</span>
          </button>

          <button
            id="admin-tab-config"
            onClick={() => setActiveTab('config')}
            className={`flex items-center gap-2.5 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'config' 
                ? 'bg-soccer-green text-white font-bold border-l-2 border-soccer-gold' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            <Settings className="w-4.5 h-4.5 text-soccer-gold" />
            <span>Configurações Jogo</span>
          </button>
        </nav>
      </aside>

      {/* CORE ADMINISTRATIVE MAIN CONTENT PANE */}
      <main className="flex-1 flex flex-col gap-6">
        
        {/* TAB 1: MAIN METRICS DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-6">
            
            {/* Headers titles */}
            <div>
              <h2 className="font-display text-2xl font-black text-white">Dashboard do Administrador</h2>
              <p className="text-white/50 text-xs mt-1">Sumário geral de faturamento e engajamento da banca virtual.</p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              
              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider font-semibold">Total de Vendas</span>
                  <DollarSign className="w-4 h-4 text-soccer-gold" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-display font-black text-white">R$ {salesTotal.toFixed(2)}</h4>
                  <span className="text-[10px] text-emerald-400 mt-1 block">▲ 100% Conversão</span>
                </div>
              </div>

              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider font-semibold">Cobs Pendentes</span>
                  <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-display font-black text-white">{pendingCount}</h4>
                  <span className="text-[10px] text-amber-500 mt-1 block">Aguardando Pix</span>
                </div>
              </div>

              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider font-semibold">Cobs Pagas</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-display font-black text-white">{paidCount}</h4>
                  <span className="text-[10px] text-emerald-400 mt-1 block">Aprovado no Asaas</span>
                </div>
              </div>

              <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider font-semibold">Total Compradores</span>
                  <Users className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <h4 className="text-xl sm:text-2xl font-display font-black text-white">{totalUsers}</h4>
                  <span className="text-[10px] text-sky-400 mt-1 block">Usuários coletores</span>
                </div>
              </div>

            </div>

            {/* SVG LIGHTWEIGHT RESPONSIVE LINE CHART CONTAINER & DATA */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5 text-left border border-white/5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/50">Histórico de Vendas (Últimos 7 Dias)</h3>
              
              <div className="h-48 w-full flex items-end justify-between gap-2.5 pt-4 border-b border-white/10 px-2">
                {lineChartData.map((d, index) => {
                  const barHeightPercent = (d.value / maxVal) * 80; // keep headroom
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="text-[10px] font-mono font-bold text-soccer-gold-light">R${d.value.toFixed(0)}</div>
                      {/* Responsive dynamic SVG-like pill bar */}
                      <div 
                        className="w-full rounded-t-md bg-gradient-to-t from-soccer-green to-soccer-gold hover:from-soccer-gold hover:to-soccer-gold-light transition-all duration-300"
                        style={{ height: `${Math.max(barHeightPercent, 10)}%` }}
                      ></div>
                      <span className="text-[10px] text-white/40 uppercase font-mono mt-1">{d.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RECENT INVOICES (LAST 5 COBRANÇAS) TABLE */}
            <div className="glass-panel rounded-2xl p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/50">Últimas Cobranças Recentes</h3>
                <button 
                  onClick={() => setActiveTab('cobrancas')} 
                  className="text-xs text-soccer-gold hover:underline flex items-center gap-1 font-medium cursor-pointer"
                >
                  Ver todas <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest font-mono font-bold">
                      <th className="py-2.5 px-3">Usuário</th>
                      <th className="py-2.5 px-3">Valor</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Data</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.slice(0, 5).map((inv) => {
                      const badge = 
                        inv.status === 'Pago' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : inv.status === 'Pendente'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse'
                          : 'bg-white/5 text-white/40 border border-white/10';

                      return (
                        <tr key={inv.id} className="border-b border-white/5 hover:bg-white/3 transition-colors text-white/90">
                          <td className="py-3 px-3">
                            <div className="font-medium text-white">{inv.userName}</div>
                            <div className="text-[10px] text-white/40">{inv.userEmail}</div>
                          </td>
                          <td className="py-3 px-3 font-mono font-bold">R$ {inv.value.toFixed(2)}</td>
                          <td className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded uppercase font-mono text-[9px] font-bold ${badge}`}>
                              {inv.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-white/50">{inv.date}</td>
                          <td className="py-3 px-3 text-right">
                            {inv.status === 'Pendente' ? (
                              <button
                                onClick={() => handleUpdateInvoiceDirect(inv.id, 'Pago')}
                                className="px-2 py-1 rounded bg-soccer-green/20 text-soccer-gold hover:bg-soccer-green text-[10px] font-bold tracking-wide uppercase transition-colors"
                                title="Liquidar Pix Manual"
                              >
                                Forçar Pago
                              </button>
                            ) : (
                              <span className="text-[10px] text-white/30 font-mono">Processado</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: COBRANÇAS COMPLETA / MANAGED INVOICES */}
        {activeTab === 'cobrancas' && (
          <div className="flex flex-col gap-6">
            
            {/* Header titles */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-black text-white">Central de Cobranças Asaas</h2>
                <p className="text-white/50 text-xs mt-1">Configure o faturamento ou simule aprovações lógicas de Pix.</p>
              </div>
              <button
                id="btn-admin-manual-inv"
                onClick={() => setShowManualModal(true)}
                className="shimmer-button inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-soccer-dark font-display font-extrabold text-xs shadow-md cursor-pointer transition-all shrink-0"
              >
                <Plus className="w-4 h-4 font-black" />
                <span>Nova cobrança manual</span>
              </button>
            </div>

            {/* Invoices Search / Filters buttons */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-white/5 rounded-2xl w-fit">
              {(['Todos', 'Pendente', 'Pago', 'Vencido'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  className={`py-1.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    statusFilter === filter
                      ? 'bg-soccer-gold text-soccer-dark font-bold'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Main table data filter */}
            <div className="glass-panel rounded-3xl p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest font-mono font-bold">
                      <th className="py-3 px-3">Fatura ID</th>
                      <th className="py-3 px-3">Comprador</th>
                      <th className="py-3 px-3">Valor</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3">Data Registro</th>
                      <th className="py-3 px-3 text-right">Operações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices
                      .filter(inv => statusFilter === 'Todos' ? true : inv.status === statusFilter)
                      .map((inv) => {
                        const badgeColor = 
                          inv.status === 'Pago' 
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30' 
                            : inv.status === 'Pendente'
                            ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30 animate-pulse'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20';

                        return (
                          <tr key={inv.id} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                            <td className="py-4 px-3 font-mono font-bold text-white/60">
                              #{inv.id}
                            </td>
                            <td className="py-4 px-3">
                              <span className="font-semibold block text-white">{inv.userName}</span>
                              <span className="text-[10px] text-white/40">{inv.userEmail}</span>
                            </td>
                            <td className="py-4 px-3 font-mono font-black text-white">R$ {inv.value.toFixed(2)}</td>
                            <td className="py-4 px-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold text-center leading-none ${badgeColor}`}>
                                {inv.status}
                              </span>
                            </td>
                            <td className="py-4 px-3 text-white/50">{inv.date}</td>
                            <td className="py-4 px-3 text-right flex items-center justify-end gap-1.5 pt-3.5">
                              {inv.status === 'Pendente' && (
                                <button
                                  onClick={() => handleUpdateInvoiceDirect(inv.id, 'Pago')}
                                  className="p-1 px-2.5 rounded bg-soccer-green/20 border border-soccer-green/40 text-soccer-gold hover:bg-soccer-green hover:text-white transition-colors text-[10px] font-bold uppercase"
                                  title="Aprovar pagamento manual"
                                >
                                  Forçar Pago
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteInvoice(inv.id)}
                                className="p-1 px-2 rounded bg-red-950/20 text-red-400 border border-red-500/10 hover:border-red-500/40 hover:bg-red-950/50 transition-colors"
                                title="Excluir cobrança"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                    })}

                    {invoices.filter(inv => statusFilter === 'Todos' ? true : inv.status === statusFilter).length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-white/30">
                          Nenhuma cobrança registrada neste filtro.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: USUÁRIOS REGISTRADOS */}
        {activeTab === 'usuarios' && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-black text-white text-left">Usuários Registrados ({users.length})</h2>
              <p className="text-white/50 text-xs mt-1">Veja seus clientes conectados, data de ingresso e inventário de figurinhas obtidas.</p>
            </div>

            <div className="glass-panel rounded-3xl p-6.5">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest font-mono font-bold">
                      <th className="py-3 px-3">ID Usuário</th>
                      <th className="py-3 px-3">Nome</th>
                      <th className="py-3 px-3">E-mail</th>
                      <th className="py-3 px-3">Ingresso</th>
                      <th className="py-3 px-3 text-center">Figurinhas Álbum</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((usr) => (
                      <tr key={usr.id} className="border-b border-white/5 hover:bg-white/3 transition-colors text-white/90">
                        <td className="py-4 px-3 font-mono text-white/50">#{usr.id}</td>
                        <td className="py-4 px-3 font-semibold text-white">{usr.name}</td>
                        <td className="py-4 px-3 font-mono">{usr.email}</td>
                        <td className="py-4 px-3 text-white/50">{usr.createdAt}</td>
                        <td className="py-4 px-3 text-center">
                          <span className="px-3 py-1 rounded bg-white/5 font-mono font-bold text-soccer-gold-light border border-white/5">
                            {usr.stickersCount} unidades
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CATÁLOGO DE FIGURINHAS (VISUALIZER) */}
        {activeTab === 'figurinhas' && (
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-2xl font-black text-white text-left">Catálogo de Figurinhas Ativas</h2>
              <p className="text-white/50 text-xs mt-1">Veja os cards disponíveis para sorteio aleatório no banco de dados.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {BASE_STICKERS.map((st) => {
                const badgeStyle = 
                  st.rarity === 'Lendário' 
                    ? 'bg-soccer-gold/20 text-soccer-gold border-soccer-gold/30' 
                    : st.rarity === 'Raro'
                    ? 'bg-sky-500/25 text-sky-450 border-sky-500/20'
                    : 'bg-white/5 text-white/50 border border-white/10';

                return (
                  <div key={st.id} className="glass-panel p-4 rounded-2xl flex flex-col justify-between border border-white/5 h-44 hover:border-soccer-gold/30 transition-all">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono text-white/40 block leading-none">NO.{st.number}</span>
                        <h4 className="font-display font-black text-base text-white mt-1">{st.name}</h4>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-white/50 leading-none">{st.position}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[9px] uppercase tracking-wider ${badgeStyle}`}>
                        {st.rarity}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-2 border-t border-white/5 pt-2">
                      <div className="flex items-center gap-2">
                        <div className="text-3xl">{st.avatarEmoji}</div>
                        <div className="flex flex-col gap-0.5 justify-center">
                          <div className="flex items-center gap-1 font-bold text-[11px] text-white/95 uppercase">
                            <span>{st.selectionFlag}</span>
                            <span>{st.selection}</span>
                          </div>
                          <span className="text-[9px] font-mono text-white/40 block leading-none">
                            {st.birthDate} · {st.height} · {st.weight}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-center justify-center px-2 py-1 rounded bg-white/5 border border-white/10 shrink-0 font-mono text-center">
                        <span className="text-[7px] text-white/40 uppercase font-semibold leading-none tracking-tight">Nota</span>
                        <span className="font-bold text-xs text-soccer-gold-light mt-0.5">{st.overall}</span>
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-2 mt-2 flex justify-between items-center text-xs">
                      <span className="text-white/40">Status Sorteio</span>
                      <span className="font-mono text-emerald-400 font-bold">DISPONÍVEL (Ativo)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: GAME LOTTERY CONFIGURATIONS */}
        {activeTab === 'config' && (
          <div className="flex flex-col gap-6 text-left">
            <div>
              <h2 className="font-display text-2xl font-black text-white">Configurações do Álbum Conectado</h2>
              <p className="text-white/50 text-xs mt-1">Ajuste os parâmetros de sorteio e chaves de homologação.</p>
            </div>

            <div className="glass-panel rounded-3xl p-6 flex flex-col gap-6 border border-white/5">
              
              {/* Box 1: Drop Rates */}
              <div className="flex flex-col gap-3 pb-6 border-b border-white/5">
                <h3 className="font-display font-medium text-sm text-soccer-gold flex items-center gap-1.5">
                  <Sliders className="w-4 h-4" />
                  <span>Taxas Controle de Raridade (%)</span>
                </h3>
                <p className="text-white/50 text-xs leading-normal">Configure a probabilidade estatística de sorteio de figurinhas digitais por tipo de card.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3.5 font-mono">
                  <div>
                    <label className="text-[10px] text-white/40 block mb-1">PROBABILIDADE LENDÁRIA</label>
                    <input type="text" readOnly value="15%" className="w-full glass-input px-3 py-2 rounded-xl text-xs text-white" />
                  </div>
                  <div>
                    <label className="text-[10px] text-white/40 block mb-1">PROBABILIDADE RARA</label>
                    <input type="text" readOnly value="35%" className="w-full glass-input px-3 py-2 rounded-xl text-xs text-white" />
                  </div>
                  <div>
                    <label className="text-[10px] text-white/40 block mb-1">PROBABILIDADE COMUM</label>
                    <input type="text" readOnly value="50%" className="w-full glass-input px-3 py-2 rounded-xl text-xs text-white" />
                  </div>
                </div>
              </div>

              {/* Box 2: Asaas Settings Keys */}
              <div className="flex flex-col gap-3">
                <h3 className="font-display font-medium text-sm text-soccer-gold flex items-center gap-1.5">
                  <Shield className="w-4 h-4" />
                  <span>Integração Gateway de Cobranças (Simulador Asaas)</span>
                </h3>
                <p className="text-white/50 text-xs leading-normal">Parâmetros das credenciais de testes do sandbox Asaas.</p>
                
                <div className="flex flex-col gap-4 pt-3 text-left">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-white/45">Asaas API Token Testes</label>
                    <input type="password" readOnly value="asaas_secret_key_6umtqgit7u7dtns3jnwly7" className="w-full glass-input px-3 py-2.5 rounded-xl text-xs font-mono" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-white/45">Asaas Webhook Ativo Endpoint</label>
                    <input type="text" readOnly value="https://albumconectado.com/api/webhooks/asaas-pix" className="w-full glass-input px-3 py-2.5 rounded-xl text-xs font-mono text-white/50" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* NEW MANUAL INVOICE GENERATOR DIALOG MODAL */}
      {showManualModal && (
        <div id="modal-backdrop-invoice" className="fixed inset-0 z-50 bg-soccer-dark/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6.5 border border-soccer-gold/30 shadow-2xl relative animate-scale-in text-left">
            <h3 className="font-display text-lg font-extrabold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-soccer-gold" />
              <span>Nova Cobrança Manual</span>
            </h3>
            <p className="text-white/50 text-xs mt-1.5 leading-relaxed">
              Crie uma fatura manual Pix sem passar pelo gateway do Asaas. Ideal para testar fluxos sem restrições.
            </p>

            <form onSubmit={handleCreateManualInvoice} className="flex flex-col gap-4 mt-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-white/55 font-bold">Nome do Cliente</label>
                <input
                  id="form-manual-name"
                  type="text"
                  placeholder="Ex: João da Silva"
                  value={newInvoiceUser}
                  onChange={(e) => setNewInvoiceUser(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-white/55 font-bold">E-mail do Cliente</label>
                <input
                  id="form-manual-email"
                  type="email"
                  placeholder="Ex: joao@gmail.com"
                  value={newInvoiceEmail}
                  onChange={(e) => setNewInvoiceEmail(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5 col-span-1">
                <label className="text-[10px] uppercase font-mono tracking-wider text-white/55 font-bold">Valor da Cobrança (R$)</label>
                <input
                  id="form-manual-value"
                  type="number"
                  step="0.01"
                  placeholder="5.00"
                  value={newInvoiceValue}
                  onChange={(e) => setNewInvoiceValue(e.target.value)}
                  className="w-full glass-input p-3 rounded-xl text-xs text-white"
                  required
                />
              </div>

              <div className="flex gap-2.5 pt-4">
                <button
                  id="btn-manual-invoice-submit"
                  type="submit"
                  className="flex-1 shimmer-button py-2.5 rounded-xl text-soccer-dark font-display font-black text-xs cursor-pointer shadow-md"
                >
                  Criar Fatura
                </button>
                <button
                  id="btn-manual-invoice-cancel"
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2.5 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
