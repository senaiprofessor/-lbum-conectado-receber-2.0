/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Zap, ShieldCheck, ArrowRight, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { Page, User } from '../types';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
  currentUser: User | null;
}

export function LandingPage({ onNavigate, currentUser }: LandingPageProps) {
  
  const handleBuyCTA = () => {
    if (currentUser) {
      onNavigate('dashboard-comprador');
    } else {
      onNavigate('login');
    }
  };

  return (
    <div id="landing-page-container" className="py-12 sm:py-20 flex flex-col gap-24 font-sans text-white">
      
      {/* HERO SECTION */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Background glow effects */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-soccer-green/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute top-1/3 -right-20 w-80 h-80 bg-soccer-gold/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-soccer-gold/10 border border-soccer-gold/20 text-soccer-gold-light text-xs font-mono w-fit animate-bounce">
            <Sparkles className="w-4 h-4 text-soccer-gold animate-pulse" />
            <span>LANÇAMENTO EXCLUSIVO: COPA 2026</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-none text-white">
            Seu próximo <span className="bg-gradient-to-r from-soccer-gold to-soccer-gold-light bg-clip-text text-transparent">Craque Lendário</span> está a um clique!
          </h1>
          
          <p className="text-white/75 text-base sm:text-xl font-light leading-relaxed max-w-2xl">
            Abra pacotes digitais instantâneos por apenas R$ 5,00. Colecione cards animados premium de Neymar Jr., Vinicius Jr. e outros astros do futebol mundial.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              id="cta-buy-hero"
              onClick={handleBuyCTA}
              className="shimmer-button flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-soccer-dark font-display font-extrabold text-base shadow-[0_10px_30px_rgba(255,215,0,0.25)] hover:shadow-[0_15px_40px_rgba(255,215,0,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              Comprar minha figurinha — R$ 5,00
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              id="cta-view-album"
              onClick={handleBuyCTA}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-display font-semibold text-base transition-all cursor-pointer"
            >
              Ver álbum completo
            </button>
          </div>

          {/* Quick numbers */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 font-display">
            <div>
              <span className="block text-2xl sm:text-3xl font-bold text-white">100%</span>
              <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest">Digital e Seguro</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-bold text-soccer-gold">+12.5k</span>
              <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest">Pacotes Abertos</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-bold text-white">R$ 5</span>
              <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-widest">Preço Único</span>
            </div>
          </div>
        </div>

        {/* Sticker Illustration Display */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative group perspective-1000">
            {/* Ambient gold glow under the card */}
            <div className="absolute inset-0 bg-soccer-gold/25 blur-3xl opacity-60 rounded-3xl group-hover:scale-110 transition-all duration-500 -z-10"></div>
            
            {/* The sticker card wrapper */}
            <div className="w-68 sm:w-80 aspect-[3/4.2] rounded-3xl border-2 border-soccer-gold p-4 bg-gradient-to-b from-soccer-navy to-soccer-green-deep flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.5),_0_0_25px_rgba(255,215,0,0.15)] transform hover:rotate-y-12 hover:-rotate-3 hover:scale-103 transition-all duration-500 ease-out cursor-pointer relative overflow-hidden">
              <div className="absolute inset-0 shimmer-gold opacity-15 pointer-events-none"></div>
              
              {/* Estilo Copa do Mundo: Bordas internas estilo figurinha física */}
              <div className="absolute inset-2 border border-white/10 rounded-2xl pointer-events-none"></div>

              {/* Header inside card - Estilo Copa */}
              <div className="flex justify-between items-center z-10 px-1 pt-1">
                <div className="flex items-center gap-1.5 font-bold font-display text-xs text-soccer-gold-light uppercase tracking-wider">
                  <span>🇧🇷</span>
                  <span>BRASIL</span>
                </div>
                <span className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-soccer-gold/25 border border-soccer-gold/40 text-[9px] uppercase font-display font-medium text-soccer-gold-light tracking-wide">
                  ★ LENDÁRIO
                </span>
              </div>

              {/* Player avatar / center */}
              <div className="my-auto flex flex-col items-center justify-center relative py-4 z-10">
                {/* Moldura circular para a figurinha original da copa */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-b from-white/10 to-white/5 border border-white/20 flex items-center justify-center shadow-inner mb-3 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                  <div className="absolute inset-0 bg-soccer-gold/5 blur-md rounded-full"></div>
                  <span className="text-5xl sm:text-6xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.4)]">
                    🪄
                  </span>
                </div>
                <div className="text-center">
                  <h3 className="font-display font-black text-xl sm:text-2xl tracking-tight text-white drop-shadow-md">
                    Neymar Jr.
                  </h3>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-soccer-gold-light font-bold">
                    ATACANTE · N° 10
                  </span>
                </div>
              </div>

              {/* Footer classico Copa do Mundo - Sem status do FIFA */}
              <div className="border-t border-white/15 pt-2.5 flex justify-between items-center z-10 px-1">
                <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-left font-mono text-[10px] text-white/80 leading-normal">
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Nascimento</span>
                    <span className="font-bold">1992</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Altura</span>
                    <span className="font-bold">1.75 m</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Peso</span>
                    <span className="font-bold">68 kg</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Edição</span>
                    <span className="font-bold text-soccer-gold-light">Copa '26</span>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center w-10 h-10 rounded-xl bg-soccer-gold text-soccer-dark font-display font-black text-sm shadow-[0_4px_12px_rgba(255,215,0,0.3)] shrink-0">
                  <span className="text-[7px] uppercase font-mono mt-0.5 font-bold tracking-tighter leading-none text-soccer-dark/60">Nota</span>
                  <span className="leading-none text-base">93</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center flex flex-col gap-4 max-w-xl mx-auto mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            Como funciona seu <span className="text-soccer-gold">Álbum Conectado</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Um processo rápido, moderno e 100% digital integrado com o intermediador de pagamentos Asaas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Step 1 */}
          <div className="glass-panel rounded-2xl p-6.5 text-center flex flex-col items-center gap-4 relative">
            <div className="absolute -top-5 w-10 h-10 rounded-full bg-soccer-green border border-white/10 text-white font-display font-bold text-center flex items-center justify-center shadow-lg">
              1
            </div>
            <div className="w-13 h-13 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 mt-2 mb-1">
              <Star className="w-6.5 h-6.5 text-soccer-gold" />
            </div>
            <h3 className="font-display font-bold text-lg">Crie sua Conta</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Cadastre-se rapidamente com e-mail e senha. Use os atalhos rápidos de teste se desejar avaliar a plataforma de inmediato.
            </p>
          </div>

          {/* Step 2 */}
          <div className="glass-panel-gold rounded-2xl p-6.5 text-center flex flex-col items-center gap-4 relative">
            <div className="absolute -top-5 w-10 h-10 rounded-full bg-soccer-gold text-soccer-dark font-display font-black text-center flex items-center justify-center shadow-lg">
              2
            </div>
            <div className="w-13 h-13 rounded-xl bg-soccer-gold/10 flex items-center justify-center border border-soccer-gold/30 mt-2 mb-1">
              <Zap className="w-6.5 h-6.5 text-soccer-gold animate-bounce" />
            </div>
            <h3 className="font-display font-bold text-lg text-soccer-gold-light">Pague via Pix</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Faça o pagamento via PIX Asaas de R$ 5,00. Nosso sistema escuta a confirmação instantaneamente para autorizar o resgate.
            </p>
          </div>

          {/* Step 3 */}
          <div className="glass-panel rounded-2xl p-6.5 text-center flex flex-col items-center gap-4 relative">
            <div className="absolute -top-5 w-10 h-10 rounded-full bg-soccer-green border border-white/10 text-white font-display font-bold text-center flex items-center justify-center shadow-lg">
              3
            </div>
            <div className="w-13 h-13 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 mt-2 mb-1">
              <Award className="w-6.5 h-6.5 text-soccer-gold" />
            </div>
            <h3 className="font-display font-bold text-lg">Revele seu Craque</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Com o pagamento aprovado, você assistirá à revelação 3D do seu card com confetes. Ele será adicionado para sempre ao seu álbum.
            </p>
          </div>

        </div>
      </section>

      {/* CORE FEATURES (3 Glass Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full border-t border-white/5 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-panel rounded-2xl p-8 flex flex-col items-start gap-4 text-left group hover:border-soccer-gold/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-soccer-green/20 border border-soccer-green/30 flex items-center justify-center text-soccer-gold">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white group-hover:text-soccer-gold transition-colors">
              Figurinhas Exclusivas
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Cards meticulosamente desenhados com dados reais baseados nas atuações dos maiores jogadores de futebol. Veja atributos de passe, velocidade, físico e raridade.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-8 flex flex-col items-start gap-4 text-left group hover:border-soccer-gold/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-soccer-green/20 border border-soccer-green/30 flex items-center justify-center text-soccer-gold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white group-hover:text-soccer-gold transition-colors">
              Pagamento via Asaas
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Integração fluida que simula o fluxo do gateway oficial Asaas. Geração automática de PIX Copia e Cola, QR Code interativo e aprovação simultânea em segundos.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-8 flex flex-col items-start gap-4 text-left group hover:border-soccer-gold/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-soccer-green/20 border border-soccer-green/30 flex items-center justify-center text-soccer-gold">
              <Star className="w-6 h-6" />
            </div>
            <h3 className="font-display text-xl font-bold text-white group-hover:text-soccer-gold transition-colors">
              Coleção Digital
            </h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Acompanhe seu progresso e mostre suas figurinhas adquiridas em seu painel pessoal. Os cards ficam salvos no seu perfil e classificados por nível de raridade.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full mt-10 py-8 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-xs sm:text-sm">
          <span>&copy; {new Date().getFullYear()} Álbum Conectado. Todos os direitos reservados.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-soccer-gold transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-soccer-gold transition-colors">Termos de Uso</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
