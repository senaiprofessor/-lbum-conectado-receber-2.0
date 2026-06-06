/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Sparkles, Trophy, Award, Check, Share2, CornerDownRight, RotateCw, Volume2 } from 'lucide-react';
import { Page, User, Sticker } from '../types';
import { BASE_STICKERS, addUserSticker } from '../data/db';

interface CardRevealProps {
  currentUser: User;
  onNavigate: (page: Page) => void;
}

export function CardReveal({ currentUser, onNavigate }: CardRevealProps) {
  const [flipped, setFlipped] = useState(false);
  const [revealedSticker, setRevealedSticker] = useState<Sticker | null>(null);
  const [confettis, setConfettis] = useState<{ id: number; left: number; delay: number; scale: number; color: string }[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  // Pick a random sticker on component mount
  useEffect(() => {
    // Pick from the global stickers base
    const randIndex = Math.floor(Math.random() * BASE_STICKERS.length);
    setRevealedSticker(BASE_STICKERS[randIndex]);

    // Populate random confettis (green & gold variations)
    const items = Array.from({ length: 65 }).map((_, i) => {
      const isGold = Math.random() > 0.5;
      const goldColors = ['#FFD700', '#FFE066', '#B8860B'];
      const greenColors = ['#2E7D32', '#1B5E20', '#4CAF50', '#A5D6A7'];
      const color = isGold 
        ? goldColors[Math.floor(Math.random() * goldColors.length)] 
        : greenColors[Math.floor(Math.random() * greenColors.length)];

      return {
        id: i,
        left: Math.random() * 100, // percentage
        delay: Math.random() * 4,  // seconds
        scale: 0.5 + Math.random() * 1,
        color
      };
    });
    setConfettis(items);
  }, []);

  const handleShare = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(`https://albumconectado.com/reveal?sticker=${revealedSticker?.id}`);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleAddToAlbum = () => {
    if (revealedSticker) {
      addUserSticker(currentUser.id, revealedSticker.id);
    }
    // Go to buyer album view
    onNavigate('dashboard-comprador');
  };

  if (!revealedSticker) return null;

  const cardRarityClass = 
    revealedSticker.rarity === 'Lendário' 
      ? 'border-2 border-soccer-gold shadow-[0_0_40px_rgba(255,215,0,0.45)]' 
      : revealedSticker.rarity === 'Raro'
      ? 'border-2 border-sky-400 shadow-[0_0_25px_rgba(56,189,248,0.3)]'
      : 'border-2 border-soccer-green shadow-[0_0_15px_rgba(46,125,50,0.2)]';

  const gradientClass =
    revealedSticker.rarity === 'Lendário'
      ? 'from-soccer-navy to-soccer-gold-dark/40'
      : revealedSticker.rarity === 'Raro'
      ? 'from-soccer-navy to-sky-950/40'
      : 'from-soccer-navy to-soccer-green-deep/30';

  const badgeColor =
    revealedSticker.rarity === 'Lendário'
      ? 'bg-soccer-gold/25 text-soccer-gold-light border-soccer-gold/40'
      : revealedSticker.rarity === 'Raro'
      ? 'bg-sky-500/20 text-sky-300 border-sky-400/30'
      : 'bg-soccer-green/20 text-soccer-green-light border-soccer-green/30';

  return (
    <div id="card-reveal-container" className="py-12 sm:py-20 flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] px-4 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-soccer-green/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* CONFETTI CANVAS REPLACEMENT */}
      {flipped && (
        <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-20">
          {confettis.map((c) => (
            <div
              key={c.id}
              className="absolute w-2 h-4 sm:w-2.5 sm:h-5 rounded-xs"
              style={{
                left: `${c.left}%`,
                top: `-20px`,
                backgroundColor: c.color,
                transform: `scale(${c.scale})`,
                animation: `fall-down 4s infinite linear`,
                animationDelay: `${c.delay}s`,
                opacity: 0.85
              }}
            />
          ))}
          <style>{`
            @keyframes fall-down {
              0% {
                transform: translateY(0px) rotate(0deg);
                opacity: 1;
              }
              100% {
                transform: translateY(115vh) rotate(720deg);
                opacity: 0;
              }
            }
          `}</style>
        </div>
      )}

      {/* REVELATION CONTAINER */}
      <div className="w-full max-w-md flex flex-col items-center gap-8 z-10 text-center">
        
        {/* Intro prompt */}
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase font-mono tracking-widest text-soccer-gold-light font-bold flex items-center justify-center gap-1">
            <Sparkles className="w-4 h-4 text-soccer-gold animate-bounce" />
            Sua Fatura Asaas foi Liquidada!
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
            {flipped ? 'Seu Craque Revelado!' : 'Clique para Revelar o Card'}
          </h2>
          <p className="text-white/50 text-xs sm:text-sm">
            {flipped ? 'Veja o jogador que você tirou deste lote' : 'Toque no verso da figurinha para virar em 3D'}
          </p>
        </div>

        {/* 3D ACTIVE FLIP CARD GRID */}
        <div 
          onClick={() => setFlipped(true)}
          className={`w-68 sm:w-76 aspect-[3/4.2] perspective-1000 cursor-pointer group`}
        >
          <div 
            className={`w-full h-full relative transform-style-3d transition-transform duration-700 ease-out ${
              flipped ? 'rotate-y-180' : 'hover:scale-103'
            }`}
          >
            {/* CARD BACK SIDE (VERSO) */}
            <div className="absolute inset-0 w-full h-full rounded-3xl border-2 border-white/10 bg-gradient-to-b from-soccer-navy via-soccer-dark to-soccer-green-deep p-6 flex flex-col items-center justify-between shadow-2xl backface-hidden z-10">
              <div className="w-full flex justify-between items-center text-white/20 font-mono text-xs">
                <span>AC_ED_2026</span>
                <span>★ NO.99</span>
              </div>

              {/* Central Soccer Crest Logo placeholder */}
              <div className="relative flex flex-col items-center justify-center py-10">
                <div className="absolute inset-0 bg-soccer-green/15 blur-2xl rounded-full scale-150"></div>
                <div className="w-20 h-20 rounded-2xl bg-soccer-green border border-soccer-gold/30 flex items-center justify-center shadow-lg group-hover:border-soccer-gold transition-colors">
                  <Award className="w-10 h-10 text-soccer-gold animate-pulse" />
                </div>
                <span className="font-display font-extrabold text-[#FFD700] tracking-tight uppercase mt-4 block text-sm">
                  Álbum Conectado
                </span>
                <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono mt-1 block">Digital Collectible</span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] font-mono text-soccer-gold/70 group-hover:text-soccer-gold">
                <span>Clique para girar</span>
                <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
              </div>
            </div>

            {/* CARD FRONT SIDE (FRENTE REVELADA) */}
            <div className={`absolute inset-0 w-full h-full rounded-3xl p-4 bg-gradient-to-b ${gradientClass} flex flex-col justify-between backface-hidden rotate-y-180 ${cardRarityClass}`}>
              
              {revealedSticker.rarity === 'Lendário' && (
                <div className="absolute inset-0 shimmer-gold opacity-15 pointer-events-none rounded-3xl"></div>
              )}

              {/* Estilo Copa do Mundo: Bordas internas estilo figurinha física */}
              <div className="absolute inset-2 border border-white/10 rounded-2xl pointer-events-none"></div>

              {/* Card Front Header - Seleção e Bandeira */}
              <div className="flex justify-between items-center z-10 px-1 pt-1">
                <div className="flex items-center gap-1.5 font-bold font-display text-xs text-white uppercase tracking-wider">
                  <span>{revealedSticker.selectionFlag}</span>
                  <span>{revealedSticker.selection}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-display font-bold border tracking-wider ${badgeColor}`}>
                  {revealedSticker.rarity}
                </span>
              </div>

              {/* Athlete Representational Face / Flag */}
              <div className="my-auto text-center flex flex-col items-center justify-center p-2 relative z-10">
                {/* Moldura circular para a figurinha original da copa */}
                <div className="relative w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-white/10 to-white/5 border border-white/20 flex items-center justify-center shadow-inner mb-3 transform scale-103 animate-bounce overflow-hidden" style={{ animationDuration: '1.2s' }}>
                  <div className="absolute inset-0 bg-white/5 blur-md rounded-full"></div>
                  <span className="text-5xl drop-shadow-[0_5px_10px_rgba(0,0,0,0.4)]">
                    {revealedSticker.avatarEmoji}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-black text-xl text-white tracking-tight drop-shadow leading-tight">
                    {revealedSticker.name}
                  </h3>
                  <span className="text-[10px] text-white/50 uppercase font-mono tracking-widest mt-1 block leading-none">
                    {revealedSticker.position} · N° {revealedSticker.number}
                  </span>
                </div>
              </div>

              {/* Ficha técnica clássica Copa do Mundo */}
              <div className="border-t border-white/10 pt-2.5 flex items-center justify-between z-10 px-1">
                <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-left font-mono text-[10px] text-white/80 leading-normal">
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Nascimento</span>
                    <span className="font-bold">{revealedSticker.birthDate}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Altura</span>
                    <span className="font-bold">{revealedSticker.height}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Peso</span>
                    <span className="font-bold">{revealedSticker.weight}</span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[8px] uppercase tracking-wider">Edição</span>
                    <span className="font-bold text-soccer-gold-light">Copa '26</span>
                  </div>
                </div>

                <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center font-display font-black text-xs shadow-lg shrink-0 ${
                  revealedSticker.rarity === 'Lendário'
                    ? 'bg-soccer-gold text-soccer-dark shadow-[0_0_15px_rgba(255,215,0,0.45)]'
                    : revealedSticker.rarity === 'Raro'
                    ? 'bg-sky-500 text-soccer-dark font-sans font-bold'
                    : 'bg-white/10 text-white'
                }`}>
                  <span className="text-[6px] tracking-tighter uppercase block leading-none font-medium opacity-75">Nota</span>
                  <span className="leading-none text-[11px] font-bold mt-0.5">{revealedSticker.overall}</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BUTTONS - Only active if flipped */}
        {flipped && (
          <div className="flex flex-col sm:flex-row gap-3 w-full animate-scale-in">
            <button
              id="btn-add-album-collect"
              onClick={handleAddToAlbum}
              className="flex-1 shimmer-button flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-soccer-dark font-display font-black text-sm shadow-[0_5px_15px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_25px_rgba(255,215,0,0.35)] transition-all cursor-pointer"
            >
              <Check className="w-4 h-4 font-black" />
              <span>Adicionar ao álbum</span>
            </button>
            <button
              id="btn-share-collect"
              onClick={handleShare}
              className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-white font-medium text-sm transition-all cursor-pointer shrink-0"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-soccer-gold" />
                  <span className="text-soccer-gold">Link copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-white/70" />
                  <span>Compartilhar</span>
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
