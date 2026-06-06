/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, LogIn, Key, Sparkles, HelpCircle, Mail, ShieldAlert } from 'lucide-react';
import { Page, User as UserType } from '../types';
import { getUsers, registerUser } from '../data/db';

interface LoginPageProps {
  onNavigate: (page: Page) => void;
  onLoginSuccess: (user: UserType) => void;
}

export function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register Form States
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  // Auto-fill logic
  const handleAutoFill = (type: 'comprador' | 'admin') => {
    setActiveTab('login');
    setLoginError('');
    
    if (type === 'comprador') {
      setLoginEmail('comprador@albumconectado.com');
      setLoginPassword('123456');
    } else {
      setLoginEmail('admin@albumconectado.com');
      setLoginPassword('123456');
    }
  };

  // Submit Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail || !loginPassword) {
      setLoginError('Por favor, preencha todos os campos.');
      return;
    }

    const allUsers = getUsers();
    const matchedUser = allUsers.find(
      u => u.email.toLowerCase() === loginEmail.trim().toLowerCase()
    );

    // Hardcode matching for test purposes (any user with 123456 passes)
    if (matchedUser && loginPassword === '123456') {
      onLoginSuccess(matchedUser);
      if (matchedUser.role === 'admin') {
        onNavigate('admin');
      } else {
        onNavigate('dashboard-comprador');
      }
    } else {
      setLoginError('Credenciais inválidas. Verifique o e-mail ou use o atalho abaixo.');
    }
  };

  // Submit Register
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess(false);

    if (!regName || !regEmail || !regPassword || !regConfirmPassword) {
      setRegError('Preencha todos os campos obrigatórios.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError('As senhas não coincidem.');
      return;
    }

    if (regPassword.length < 6) {
      setRegError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    const newUser = registerUser(regName, regEmail);
    if (!newUser) {
      setRegError('Este e-mail já está cadastrado em nossa base.');
      return;
    }

    setRegSuccess(true);
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setRegConfirmPassword('');
    
    // Auto login after tiny delay
    setTimeout(() => {
      onLoginSuccess(newUser);
      onNavigate('dashboard-comprador');
    }, 1500);
  };

  return (
    <div id="login-page-container" className="py-12 sm:py-20 flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] px-4">
      
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-soccer-green/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="w-full max-w-md flex flex-col gap-6">
        
        {/* Card Principal */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Subtle golden top glow */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-soccer-gold to-transparent"></div>
          
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Acesse seu <span className="text-soccer-gold">Álbum</span>
            </h2>
            <p className="text-white/50 text-xs sm:text-sm mt-1.5">
              Faça login para gerenciar suas figurinhas e gerar cobranças
            </p>
          </div>

          {/* TABS CONTROLS */}
          <div className="flex p-1 bg-white/5 rounded-xl border border-white/5 mb-6">
            <button
              id="tab-entrar"
              type="button"
              onClick={() => { setActiveTab('login'); setLoginError(''); setRegError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'login'
                  ? 'bg-soccer-gold text-soccer-dark shadow-md font-bold'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Entrar
            </button>
            <button
              id="tab-cadastrar"
              type="button"
              onClick={() => { setActiveTab('register'); setLoginError(''); setRegError(''); }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'register'
                  ? 'bg-soccer-gold text-soccer-dark shadow-md font-bold'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              Cadastrar
            </button>
          </div>

          {/* FORM: LOGIN */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4 text-left">
              {loginError && (
                <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="login-email"
                    type="email"
                    placeholder="comprador@albumconectado.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">Senha</label>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-[11px] text-soccer-gold hover:underline">Esqueci a senha?</a>
                </div>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="login-password"
                    type="password"
                    placeholder="Sua senha secreta"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <button
                id="btn-submit-login"
                type="submit"
                className="w-full mt-2 shimmer-button py-3 px-4 rounded-xl text-soccer-dark font-display font-extrabold text-sm shadow-[0_5px_15px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_25px_rgba(255,215,0,0.3)] transition-all cursor-pointer"
              >
                Conectar ao Álbum
              </button>
            </form>
          )}

          {/* FORM: REGISTER */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-4 text-left">
              {regError && (
                <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              {regSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cadastro efetuado! Conectando você...</span>
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">Seu Nome completo</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="reg-name"
                    type="text"
                    placeholder="João Silva"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">E-mail</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="reg-email"
                    type="email"
                    placeholder="seuemail@provedor.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">Senha de Acesso</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="reg-password"
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase font-mono tracking-wider text-white/50 font-bold">Confirmar Senha</label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3.5 w-4 h-4 text-white/30" />
                  <input
                    id="reg-confirm-password"
                    type="password"
                    placeholder="Confirme sua senha"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    className="w-full glass-input pl-10.5 pr-4 py-3 rounded-xl text-sm transition-all text-white font-medium"
                    required
                  />
                </div>
              </div>

              <button
                id="btn-submit-register"
                type="submit"
                className="w-full mt-2 shimmer-button py-3 px-4 rounded-xl text-soccer-dark font-display font-extrabold text-sm shadow-[0_5px_15px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_25px_rgba(255,215,0,0.3)] transition-all cursor-pointer"
              >
                Criar minha Conta
              </button>
            </form>
          )}

        </div>

        {/* Card de atalhos (OBRIGATÓRIO) */}
        <div className="glass-panel-gold rounded-2xl p-5 text-center relative border border-soccer-gold/20 shadow-lg">
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <Sparkles className="w-4 h-4 text-soccer-gold animate-pulse" />
            <h4 id="shortcut-card-title" className="font-display font-bold text-xs text-soccer-gold-light uppercase tracking-widest leading-none">
              Acesso rápido para teste
            </h4>
          </div>
          <p className="text-white/40 text-[10px] leading-tight mb-4">
            Utilize os atalhos abaixo para preencher automaticamente as credenciais homologadas e testar os painéis com dados reais.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              id="btn-shortcut-comprador"
              type="button"
              onClick={() => handleAutoFill('comprador')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-soccer-green/10 border border-soccer-green/30 hover:border-soccer-green text-soccer-green-light hover:text-white hover:bg-soccer-green/20 text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Comprador</span>
            </button>
            <button
              id="btn-shortcut-admin"
              type="button"
              onClick={() => handleAutoFill('admin')}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-soccer-gold/5 border border-soccer-gold/25 hover:border-soccer-gold text-soccer-gold hover:text-soccer-dark hover:bg-soccer-gold text-xs font-semibold tracking-wide transition-all uppercase cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Administrador</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
