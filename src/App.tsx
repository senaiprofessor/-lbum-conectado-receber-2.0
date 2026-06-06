/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Page, User, Invoice } from './types';
import { Header } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { BuyerDashboard } from './components/BuyerDashboard';
import { AsaasPayment } from './components/AsaasPayment';
import { CardReveal } from './components/CardReveal';
import { AdminDashboard } from './components/AdminDashboard';
import { initDatabase } from './data/db';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentInvoice, setCurrentInvoice] = useState<Invoice | null>(null);

  // Initialize DB on App startup
  useEffect(() => {
    initDatabase();
    
    // Check if session exists in memory (e.g. for testing fluidity)
    const storedUser = localStorage.getItem('ac_current_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ac_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('landing');
    localStorage.removeItem('ac_current_user');
  };

  const handlePaymentSuccess = () => {
    setCurrentPage('revelacao');
  };

  const handleNavigate = (page: Page) => {
    // If navigating, scroll to top of window
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentPage(page);
  };

  // Render current virtual view
  const renderCurrentView = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} currentUser={currentUser} />;
        
      case 'login':
        return (
          <LoginPage 
            onNavigate={handleNavigate} 
            onLoginSuccess={handleLoginSuccess} 
          />
        );
        
      case 'dashboard-comprador':
        if (!currentUser) {
          return <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
        }
        return (
          <BuyerDashboard 
            currentUser={currentUser} 
            onNavigate={handleNavigate} 
            setCurrentInvoice={setCurrentInvoice} 
          />
        );
        
      case 'pagamento':
        if (!currentUser) {
          return <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
        }
        return (
          <AsaasPayment 
            currentInvoice={currentInvoice} 
            onNavigate={handleNavigate} 
            onPaymentSuccess={handlePaymentSuccess} 
          />
        );
        
      case 'revelacao':
        if (!currentUser) {
          return <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
        }
        return (
          <CardReveal 
            currentUser={currentUser} 
            onNavigate={handleNavigate} 
          />
        );
        
      case 'admin':
        if (!currentUser || currentUser.role !== 'admin') {
          // Force login view with info
          return <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />;
        }
        return (
          <AdminDashboard 
            currentUser={currentUser} 
            onNavigate={handleNavigate} 
          />
        );
        
      default:
        return <LandingPage onNavigate={handleNavigate} currentUser={currentUser} />;
    }
  };

  return (
    <div className="min-h-screen bg-soccer-gradient flex flex-col justify-between text-white overflow-x-hidden">
      
      {/* Dynamic Navigation Header */}
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        currentUser={currentUser} 
        onLogout={handleLogout} 
      />

      {/* Main Screen Content View */}
      <span className="flex-1 w-full block">
        {renderCurrentView()}
      </span>

      {/* Embedded footer if not landing (since landing already has a footer) */}
      {currentPage !== 'landing' && (
        <span className="w-full text-center py-6 border-t border-white/5 text-white/30 text-xs mt-12 block">
          &copy; {new Date().getFullYear()} Álbum Conectado. Plataforma Web Fútbol de Colecionáveis.
        </span>
      )}
      
    </div>
  );
}
