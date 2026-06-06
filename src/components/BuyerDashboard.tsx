/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Zap, Sparkles, TrendingUp, Compass, ChevronRight, Activity, ArrowRight, ShieldCheck } from 'lucide-react';
import { Page, User, Sticker, Invoice } from '../types';
import { getStickersForUser, getInvoices, addInvoice } from '../data/db';

interface BuyerDashboardProps {
  currentUser: User;
  onNavigate: (page: Page) => void;
  setCurrentInvoice: (invoice: Invoice) => void;
}

export function BuyerDashboard({ currentUser, onNavigate, setCurrentInvoice }: BuyerDashboardProps) {
  const stickers = getStickersForUser(currentUser.id);
  const invoices = getInvoices().filter(inv => inv.userEmail.toLowerCase() === currentUser.email.toLowerCase());
  
  // Find the latest invoice status
  const latestInvoice = invoices.length > 0 ? invoices[0] : null;

  // Handler for buy button
  const handleBuySticker = () => {
    // Generate a checkout Invoice for R$ 5,00
    const newInv = addInvoice(currentUser.name, currentUser.email, 5.00);
    setCurrentInvoice(newInv);
    onNavigate('pagamento');
  };

  // Get status details
  const getInvoiceStatusNode = () => {
    if (!latestInvoice) return null;
    
    if (latestInvoice.status === 'Pendente') {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          <span>Última Compra: Aguardando Pagamento (ID: {latestInvoice.id})</span>
          <button 
            onClick={() => {
              setCurrentInvoice(latestInvoice);
              onNavigate('pagamento');
            }} 
            className="ml-2 font-bold text-amber-200 underline hover:text-white flex items-center gap-0.5"
          >
            Pagar Pix <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      );
    } else if (latestInvoice.status === 'Pago') {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>Última Compra: Pago!</span>
          <button 
            onClick={() => {
              setCurrentInvoice(latestInvoice);
              onNavigate('revelacao');
            }} 
            className="ml-2 font-bold text-white uppercase tracking-wider bg-soccer-green px-2 py-0.5 rounded text-[10px] hover:bg-soccer-green-light animate-bounce flex items-center gap-0.5"
          >
            Revelar Figurinha <Sparkles className="w-3 h-3 text-soccer-gold" />
          </button>
        </div>
      );
    } else {
      return (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/40 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-white/20"></span>
          <span>Último Status: Figurinha Revelada</span>
        </div>
      );
    }
  };

  return (
    <div id="buyer-dashboard-container" className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left font-sans flex flex-col gap-10">
      
      {/* Header and Greetings */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-white/5 pb-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Coleção de <span className="text-soccer-gold">{currentUser.name}</span>
          </h1>
          <p className="text-white/50 text-sm mt-1">
            Gerencie seu álbum e adquira figurinhas premium em tempo real.
          </p>
        </div>
        <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
          {getInvoiceStatusNode()}
        </div>
      </div>

      {/* Stats Cards (Mini Grid) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-panel rounded-2xl p-4.5 flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-soccer-green/10 border border-soccer-green/30 flex items-center justify-center text-soccer-gold">
            <Award className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-white/40 text-[10px] font-mono uppercase block tracking-wider leading-none">Total no Álbum</span>
            <span className="font-display font-black text-xl text-white">{stickers.length}</span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-soccer-gold/10 border border-soccer-gold/30 flex items-center justify-center text-soccer-gold">
            <Sparkles className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-white/40 text-[10px] font-mono uppercase block tracking-wider leading-none">Lendárias</span>
            <span className="font-display font-black text-xl text-soccer-gold">
              {stickers.filter(s => s.rarity === 'Lendário').length}
            </span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400">
            <Zap className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-white/40 text-[10px] font-mono uppercase block tracking-wider leading-none">Raras</span>
            <span className="font-display font-black text-xl text-sky-400">
              {stickers.filter(s => s.rarity === 'Raro').length}
            </span>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-4.5 flex gap-4 items-center">
          <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400">
            <Activity className="w-5.5 h-5.5" />
          </div>
          <div>
            <span className="text-white/40 text-[10px] font-mono uppercase block tracking-wider leading-none">Comuns</span>
            <span className="font-display font-black text-xl text-emerald-400">
              {stickers.filter(s => s.rarity === 'Comum').length}
            </span>
          </div>
        </div>
      </div>

      {/* HERO / BUY CALL TO ACTION */}
      <div className="glass-panel-gold rounded-3xl p-6 sm:p-8 border border-soccer-gold/30 shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Decorative corner beam */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-soccer-gold/5 rounded-full blur-2xl -z-10"></div>
        <div className="absolute inset-0 shimmer-gold opacity-5 pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 text-left max-w-2xl">
          <div className="relative shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-soccer-gold text-soccer-dark shadow-[0_0_20px_rgba(255,215,0,0.3)]">
            <Sparkles className="w-8 h-8 text-soccer-dark animate-pulse" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-soccer-gold/20 text-soccer-gold-light text-[10px] font-mono uppercase font-bold mb-2">
              Pacote Especial Asaas Pix
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-black text-white leading-tight">
              Sua próxima figurinha te espera!
            </h2>
            <p className="text-white/70 text-sm mt-1 max-w-lg leading-relaxed">
              Adquira já o seu pacote virtual por apenas <strong className="text-soccer-gold-light">R$ 5,00</strong>. Nosso sistema de inteligência de sorteio distribui craques aleatórios com taxas justas de raridade.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-stretch sm:items-end gap-3 shrink-0">
          <div className="text-left sm:text-right">
            <span className="text-white/40 text-xs block font-mono">Duração do Lote</span>
            <span className="text-base font-extrabold text-white">Preço Fixo de Lançamento</span>
          </div>
          <button
            id="btn-buy-dashboard"
            onClick={handleBuySticker}
            className="shimmer-button flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl text-soccer-dark font-display font-black text-sm shadow-[0_10px_25px_rgba(255,215,0,0.2)] hover:shadow-[0_15px_30px_rgba(255,215,0,0.4)] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Pegar Figurinha • R$ 5,00</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SECTION "MINHAS FIGURINHAS" */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg sm:text-xl text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-soccer-gold" />
            <span>Meu Álbum ({stickers.length})</span>
          </h3>
          <span className="text-xs text-white/50 bg-white/5 px-2.5 py-1 rounded">
            Moeda: BRL
          </span>
        </div>

        {stickers.length === 0 ? (
          /* Empty State */
          <div className="glass-panel rounded-2xl py-12 px-6 text-center border-dashed border-white/10 flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-white/30 border border-white/5">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-display font-bold text-white text-base">Seu álbum está vazio</h4>
              <p className="text-white/40 text-xs max-w-sm mx-auto mt-1 leading-relaxed">
                Você ainda não adquiriu nenhuma figurinha para o seu álbum. Compre o seu primeiro craque futebolístico acima por R$ 5,00!
              </p>
            </div>
            <button
              id="btn-empty-buy"
              onClick={handleBuySticker}
              className="mt-2 text-xs font-bold text-soccer-gold border border-soccer-gold/40 hover:border-soccer-gold px-4 py-2 rounded-xl bg-soccer-gold/5 hover:bg-soccer-gold/10 transition-colors"
            >
              Comprar figurinha inicial
            </button>
          </div>
        ) : (
          /* Collection Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {stickers.map((st, index) => {
              // Custom class for rarity highlights
              const cardClass = 
                st.rarity === 'Lendário' 
                  ? 'glass-panel-gold border-soccer-gold/40 shadow-[0_4px_20px_rgba(255,215,0,0.08)]' 
                  : st.rarity === 'Raro'
                  ? 'border-sky-500/30 bg-gradient-to-b from-soccer-navy to-sky-950/20 shadow-[0_4px_15px_rgba(14,165,233,0.06)]'
                  : 'glass-panel-green border-soccer-green/30';

              const rarityBadgeColor =
                st.rarity === 'Lendário'
                  ? 'bg-soccer-gold/20 text-soccer-gold-light border-soccer-gold/30'
                  : st.rarity === 'Raro'
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                  : 'bg-soccer-green/20 text-soccer-green-light border-soccer-green/30';

              return (
                <div 
                  key={`${st.id}-${index}`}
                  className={`rounded-2xl border p-4.5 flex flex-col justify-between aspect-[3/4.2] hover:scale-103 transition-all duration-300 relative group overflow-hidden ${cardClass}`}
                >
                  {st.rarity === 'Lendário' && (
                    <div className="absolute inset-0 shimmer-gold opacity-10 pointer-events-none"></div>
                  )}

                  {/* Copa do Mundo Internal Border */}
                  <div className="absolute inset-2.5 border border-white/5 rounded-xl pointer-events-none"></div>

                  {/* Card Header - Seleção e Bandeira */}
                  <div className="flex justify-between items-center bg-transparent z-10 px-0.5 pt-0.5">
                    <div className="flex items-center gap-1 font-bold font-display text-[10px] text-white/90 uppercase tracking-wider">
                      <span>{st.selectionFlag}</span>
                      <span className="truncate max-w-[70px]">{st.selection}</span>
                    </div>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-display font-medium border uppercase tracking-wider ${rarityBadgeColor}`}>
                      {st.rarity}
                    </span>
                  </div>

                  {/* Grid Athlete avatar representation */}
                  <div className="my-auto text-center flex flex-col items-center justify-center p-2 relative z-10">
                    <div className="relative w-18 h-18 rounded-full bg-gradient-to-b from-white/10 to-white/5 border border-white/10 flex items-center justify-center shadow-inner mb-2 group-hover:scale-105 transition-all">
                      <div className="absolute inset-0 bg-white/5 blur-xs rounded-full"></div>
                      <span className="text-4.5xl drop-shadow-md">
                        {st.avatarEmoji}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-white tracking-tight leading-tight">{st.name}</h4>
                      <span className="text-[9px] text-white/55 uppercase font-mono tracking-widest block mt-0.5">{st.position} · N° {st.number}</span>
                    </div>
                  </div>

                  {/* Ficha técnica Copa do Mundo */}
                  <div className="border-t border-white/5 pt-2.5 flex items-center justify-between z-10 px-0.5">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-left font-mono text-[9px] text-white/70 leading-tight">
                      <div>
                        <span className="text-white/35 text-[7px] uppercase tracking-wider block">Nasc.</span>
                        <span className="font-bold">{st.birthDate}</span>
                      </div>
                      <div>
                        <span className="text-white/35 text-[7px] uppercase tracking-wider block">Altura</span>
                        <span className="font-bold">{st.height}</span>
                      </div>
                      <div>
                        <span className="text-white/35 text-[7px] uppercase tracking-wider block">Peso</span>
                        <span className="font-bold">{st.weight}</span>
                      </div>
                      <div>
                        <span className="text-white/35 text-[7px] uppercase tracking-wider block">Edição</span>
                        <span className="font-semibold text-soccer-gold-light">Copa '26</span>
                      </div>
                    </div>

                    <div className={`w-8 h-8 rounded-lg flex flex-col items-center justify-center font-display font-black text-xs shrink-0 ${
                      st.rarity === 'Lendário'
                        ? 'bg-soccer-gold text-soccer-dark shadow-[0_0_8px_rgba(255,215,0,0.3)]'
                        : st.rarity === 'Raro'
                        ? 'bg-sky-500 text-soccer-dark'
                        : 'bg-white/10 text-white'
                    }`}>
                      <span className="text-[6px] tracking-tighter uppercase block leading-none font-medium opacity-75">Nota</span>
                      <span className="leading-none text-[11px] font-bold mt-0.5">{st.overall}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
