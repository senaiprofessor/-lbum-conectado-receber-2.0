/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, LogIn, LogOut, Award, User } from 'lucide-react';
import { Page, User as UserType } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  currentUser: UserType | null;
  onLogout: () => void;
}

export function Header({ currentPage, onNavigate, currentUser, onLogout }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          id="btn-nav-logo"
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-soccer-green to-soccer-green-deep border border-soccer-gold/30 group-hover:border-soccer-gold transition-all duration-300">
            <Award className="w-5.5 h-5.5 text-soccer-gold animate-pulse" />
          </div>
          <div className="text-left">
            <span className="font-display font-bold text-lg leading-none tracking-tight block text-white group-hover:text-soccer-gold transition-colors">
              Álbum<span className="text-soccer-gold">Conectado</span>
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/50 block">Figurinhas Digitais</span>
          </div>
        </button>

        {/* Action Buttons */}
        <div id="header-actions" className="flex items-center gap-2 sm:gap-3">
          {currentPage === 'landing' && (
            <button
              id="btn-admin-sutil"
              onClick={() => onNavigate('login')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-white/40 hover:text-soccer-gold hover:bg-white/5 text-xs transition-all duration-200"
              title="Acesso Área Administrativa"
            >
              <Shield className="w-3.5 h-3.5 text-soccer-gold/60" />
              <span className="hidden sm:inline font-sans font-medium">Área Admin</span>
            </button>
          )}

          {currentUser ? (
            <div className="flex items-center gap-2 sm:gap-4">
              <button 
                id="btn-user-profile-nav"
                onClick={() => onNavigate(currentUser.role === 'admin' ? 'admin' : 'dashboard-comprador')} 
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/90 text-sm font-medium transition-colors"
              >
                <div className="w-7 h-7 rounded-md bg-soccer-green flex items-center justify-center text-xs font-bold border border-white/10">
                  {currentUser.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="hidden md:inline">{currentUser.name}</span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-soccer-gold/20 text-soccer-gold-light border border-soccer-gold/25 font-bold">
                  {currentUser.role === 'admin' ? 'Admin' : 'Comprador'}
                </span>
              </button>

              <button
                id="btn-logout"
                onClick={onLogout}
                className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 hover:text-red-300 transition-all cursor-pointer"
                title="Sair da Conta"
              >
                <LogOut className="w-4 sm:h-5 h-4 sm:w-5" />
              </button>
            </div>
          ) : (
            <button
              id="btn-header-login"
              onClick={() => onNavigate('login')}
              className="flex items-center gap-2 px-4.5 py-2 rounded-xl text-white font-medium text-sm glass-panel border border-soccer-gold/50 shadow-[0_0_15px_rgba(255,215,0,0.1)] hover:shadow-[0_0_20px_rgba(255,215,0,0.25)] hover:bg-soccer-gold/10 hover:border-soccer-gold transition-all duration-300 cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-soccer-gold" />
              <span>Entrar</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
}
