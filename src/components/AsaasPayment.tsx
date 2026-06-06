/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ShieldCheck, HelpCircle, Copy, Check, Clock, QrCode, AlertCircle, RefreshCw, Sparkles, Award } from 'lucide-react';
import { Page, Invoice } from '../types';
import { updateInvoiceStatus } from '../data/db';

interface AsaasPaymentProps {
  currentInvoice: Invoice | null;
  onNavigate: (page: Page) => void;
  onPaymentSuccess: () => void;
}

export function AsaasPayment({ currentInvoice, onNavigate, onPaymentSuccess }: AsaasPaymentProps) {
  const [created, setCreated] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(900); // 15 mins count
  const [verifying, setVerifying] = useState(false);
  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'checking' | 'success'>('idle');

  // Hardcoded PIX key to copy
  const pixKey = "00020126580014br.gov.bcb.pix01366umtqgit-720361089536-albumconectado52040000530398654045.005802BR5915Album Conectado6009Sao Paulo62070503***6304ED1A";

  // Countdown clock effect
  useEffect(() => {
    if (!created) return;
    
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [created]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleGenerateInvoice = () => {
    setGenerating(true);
    // Simulate Asaas API Call latency
    setTimeout(() => {
      setGenerating(false);
      setCreated(true);
    }, 1200);
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerifyPayment = () => {
    setVerifying(true);
    setVerifyStatus('checking');

    // Simulate payment clearing check webhook/API
    setTimeout(() => {
      if (currentInvoice) {
        updateInvoiceStatus(currentInvoice.id, 'Pago');
      }
      setVerifyStatus('success');
      
      // Call success handler after showing success animation
      setTimeout(() => {
        setVerifying(false);
        onPaymentSuccess(); // callback to transition to reveal
      }, 1800);
    }, 2000);
  };

  if (!currentInvoice) {
    return (
      <div className="py-20 text-center text-white">
        <p className="text-white/40 mb-4">Nenhuma cobrança ativa encontrada.</p>
        <button 
          onClick={() => onNavigate('dashboard-comprador')}
          className="text-soccer-gold font-bold underline"
        >
          Voltar ao Painel
        </button>
      </div>
    );
  }

  return (
    <div id="asaas-payment-container" className="py-12 sm:py-20 flex flex-col items-center justify-center min-h-[calc(100vh-10rem)] px-4">
      
      {/* Background glowing circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-soccer-green/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      <div className="w-full max-w-lg">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
          
          {/* Accent Gold top header line */}
          <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-soccer-gold to-transparent"></div>

          {/* Heading */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/5 border border-white/10 text-white/50 text-[10px] font-mono mb-3">
              TRANSACÃO INTERMEDIÇÃO ASAAS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Finalizar <span className="text-soccer-gold">Compra</span>
            </h2>
            <p className="text-white/50 text-xs sm:text-sm mt-1">
              Fatura ID: <span className="font-mono font-medium">{currentInvoice.id}</span>
            </p>
          </div>

          {/* SUMMARY OF THE PURCHASE */}
          <div className="bg-white/5 rounded-2xl border border-white/5 p-4.5 mb-6 text-left">
            <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 block mb-2 font-bold">Resumo do Pedido</span>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-soccer-gold/20 flex items-center justify-center text-soccer-gold border border-soccer-gold/30">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">1x Figurinha Especial Craque</h4>
                  <span className="text-white/40 text-xs">Sorteio Aleatório Garantido</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-white/40 block leading-none">Subtotal</span>
                <span className="font-display font-extrabold text-lg text-soccer-gold-light">R$ 5,00</span>
              </div>
            </div>
          </div>

          {/* GENERATE STAGE: BUTTON OR DETAILS */}
          {!created ? (
            <div className="py-6 flex flex-col gap-6 items-center">
              <div className="w-16 h-16 rounded-full bg-soccer-green/10 flex items-center justify-center border border-soccer-green/30 text-soccer-green-light">
                <QrCode className="w-8 h-8" />
              </div>
              <div className="text-center max-w-sm">
                <h3 className="font-display font-bold text-base text-white">Pronto para gerar o Pix</h3>
                <p className="text-white/50 text-xs mt-2 leading-relaxed">
                  Ao clicar abaixo, conectaremos com a API do Asaas e criaremos uma cobrança rastreável via PIX homologada com expiração de 15 minutos.
                </p>
              </div>
              <button
                id="btn-generate-asaas"
                onClick={handleGenerateInvoice}
                disabled={generating}
                className="w-full shimmer-button py-3.5 px-6 rounded-xl text-soccer-dark font-display font-black text-sm shadow-[0_5px_15px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_25px_rgba(255,215,0,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Conectando com Asaas...</span>
                  </>
                ) : (
                  <>
                    <QrCode className="w-4 h-4" />
                    <span>Gerar cobrança via Asaas</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* IF INVOICE PIX GENERATED */
            <div className="flex flex-col gap-6 text-left">
              
              {/* Fake QR Code and PIX layout */}
              <div className="bg-white/3 py-6 px-4 rounded-2xl flex flex-col items-center gap-4 border border-white/5 relative">
                
                {/* Simulated Verification Overlay */}
                {verifying && (
                  <div className="absolute inset-0 bg-soccer-dark/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-6 text-center z-20">
                    {verifyStatus === 'checking' && (
                      <div className="flex flex-col items-center gap-4">
                        <div className="relative flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full border-4 border-soccer-gold border-t-transparent animate-spin"></div>
                          <Sparkles className="w-5 h-5 text-soccer-gold absolute animate-pulse" />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-base text-white">Escutando Webhook Asaas...</h4>
                          <p className="text-white/50 text-xs mt-1">Verificando recebimento do pix em tempo real</p>
                        </div>
                      </div>
                    )}

                    {verifyStatus === 'success' && (
                      <div className="flex flex-col items-center gap-4 animate-scale-in">
                        <div className="w-16 h-16 rounded-full bg-soccer-green border border-emerald-400 flex items-center justify-center text-white scale-110 shadow-lg shadow-soccer-green/30">
                          <Check className="w-8 h-8 font-black" />
                        </div>
                        <div>
                          <h4 className="font-display font-black text-lg text-emerald-400">Transação Confirmada!</h4>
                          <p className="text-white/60 text-xs mt-1">Sua figurinha foi gerada com perfeição.</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Simulated QR Code SVG */}
                <div id="simulated-qr-box" className="p-3 bg-white rounded-2xl border border-white/10 shadow-md">
                  <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none">
                    {/* Background */}
                    <rect width="100" height="100" rx="6" fill="#FFFFFF"/>
                    {/* Top Left square anchor */}
                    <rect x="8" y="8" width="22" height="22" fill="#0D1B2A" />
                    <rect x="13" y="13" width="12" height="12" fill="#FFFFFF" />
                    <rect x="16" y="16" width="6" height="6" fill="#0D1B2A" />

                    {/* Top Right square anchor */}
                    <rect x="70" y="8" width="22" height="22" fill="#0D1B2A" />
                    <rect x="75" y="13" width="12" height="12" fill="#FFFFFF" />
                    <rect x="78" y="16" width="6" height="6" fill="#0D1B2A" />

                    {/* Bottom Left square anchor */}
                    <rect x="8" y="70" width="22" height="22" fill="#0D1B2A" />
                    <rect x="13" y="75" width="12" height="12" fill="#FFFFFF" />
                    <rect x="16" y="78" width="6" height="6" fill="#0D1B2A" />

                    {/* Central pixels matrix representation */}
                    <rect x="36" y="8" width="5" height="5" fill="#0D1B2A" />
                    <rect x="46" y="12" width="10" height="5" fill="#0D1B2A" />
                    <rect x="41" y="24" width="5" height="10" fill="#0D1B2A" />
                    <rect x="56" y="22" width="10" height="5" fill="#0D1B2A" />
                    
                    <rect x="8" y="36" width="15" height="5" fill="#0D1B2A" />
                    <rect x="13" y="46" width="5" height="15" fill="#0D1B2A" />
                    <rect x="25" y="41" width="10" height="5" fill="#0D1B2A" />
                    <rect x="22" y="56" width="5" height="10" fill="#0D1B2A" />

                    <rect x="36" y="36" width="28" height="28" fill="#1B5E20" />
                    <rect x="44" y="44" width="12" height="12" fill="#FFFFFF" />
                    <circle cx="50" cy="50" r="3" fill="#1B5E20" />

                    <rect x="70" y="36" width="10" height="15" fill="#0D1B2A" />
                    <rect x="85" y="46" width="5" height="15" fill="#0D1B2A" />
                    <rect x="78" y="56" width="12" height="5" fill="#0D1B2A" />

                    <rect x="36" y="70" width="15" height="5" fill="#0D1B2A" />
                    <rect x="46" y="80" width="10" height="10" fill="#0D1B2A" />
                    <rect x="38" y="86" width="5" height="5" fill="#0D1B2A" />

                    <rect x="70" y="70" width="10" height="5" fill="#0D1B2A" />
                    <rect x="80" y="80" width="12" height="12" fill="#0D1B2A" />
                    <rect x="75" y="88" width="3" height="3" fill="#0D1B2A" />
                  </svg>
                </div>

                {/* Countdown timer */}
                <div className="flex items-center gap-1.5 text-xs text-white/50 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                  <Clock className="w-3.5 h-3.5 text-soccer-gold animate-spin-slow" />
                  <span>Cobrança expira em</span>
                  <strong className="text-white font-mono font-bold">{formatTimer(timeRemaining)}</strong>
                </div>
              </div>

              {/* Instruction alert */}
              <div className="text-center">
                <span className="text-xs text-white/60 block leading-normal mb-1">
                  Escaneie o QR Code acima ou copie a linha digitável PIX abaixo.
                </span>
                <span className="text-[11px] text-soccer-gold-light font-medium block">
                  Após o pagamento, sua figurinha será revelada automaticamente
                </span>
              </div>

              {/* Pix Copy and Paste Area */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-mono tracking-wider text-white/40 font-bold">Pix Copia e Cola</label>
                <div className="flex gap-2">
                  <input
                    id="pix-copiável-input"
                    type="text"
                    readOnly
                    value={pixKey}
                    className="flex-1 glass-input px-3 py-2.5 rounded-xl text-xs font-mono text-white/70 overflow-hidden text-ellipsis whitespace-nowrap"
                  />
                  <button
                    id="btn-copy-pix"
                    type="button"
                    onClick={handleCopyKey}
                    className="px-4 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs font-medium shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-soccer-gold" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom buttons: Já paguei & Voltar */}
              <div className="flex flex-col gap-2.5 pt-4">
                <button
                  id="btn-verify-payment"
                  onClick={handleVerifyPayment}
                  className="w-full shimmer-button py-3.5 px-6 rounded-xl text-soccer-dark font-display font-black text-sm shadow-[0_5px_15px_rgba(255,215,0,0.15)] hover:shadow-[0_8px_25px_rgba(255,215,0,0.35)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span>Já paguei — Verificar pagamento</span>
                </button>

                <button
                  id="btn-back-to-dash-pay"
                  onClick={() => onNavigate('dashboard-comprador')}
                  className="w-full py-2.5 rounded-xl text-xs font-medium text-white/40 hover:text-white/75 bg-transparent hover:bg-white/5 transition-colors cursor-pointer text-center"
                >
                  Cancelar e voltar para o Álbum
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
