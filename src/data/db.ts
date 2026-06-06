/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sticker, User, Invoice, UserSticker } from '../types';

export const BASE_STICKERS: Sticker[] = [
  {
    id: 'st-ney',
    name: 'Neymar Jr.',
    position: 'Atacante',
    rarity: 'Lendário',
    number: '10',
    overall: 93,
    selection: 'Brasil',
    selectionFlag: '🇧🇷',
    weight: '68 kg',
    height: '1.75 m',
    birthDate: '1992',
    avatarEmoji: '🪄',
    pace: 89,
    shooting: 89,
    passing: 88,
    dribbling: 94,
    defending: 37,
    physical: 62
  },
  {
    id: 'st-vini',
    name: 'Vinicius Jr.',
    position: 'Atacante',
    rarity: 'Raro',
    number: '7',
    overall: 89,
    selection: 'Brasil',
    selectionFlag: '🇧🇷',
    weight: '73 kg',
    height: '1.76 m',
    birthDate: '2000',
    avatarEmoji: '⚡',
    pace: 97,
    shooting: 84,
    passing: 80,
    dribbling: 91,
    defending: 29,
    physical: 68
  },
  {
    id: 'st-rodri',
    name: 'Rodri',
    position: 'Meio-campo',
    rarity: 'Comum',
    number: '16',
    overall: 91,
    selection: 'Espanha',
    selectionFlag: '🇪🇸',
    weight: '82 kg',
    height: '1.91 m',
    birthDate: '1996',
    avatarEmoji: '🧠',
    pace: 75,
    shooting: 72,
    passing: 81,
    dribbling: 79,
    defending: 76,
    physical: 74
  },
  {
    id: 'st-messi',
    name: 'Lionel Messi',
    position: 'Atacante',
    rarity: 'Lendário',
    number: '10',
    overall: 92,
    selection: 'Argentina',
    selectionFlag: '🇦🇷',
    weight: '72 kg',
    height: '1.70 m',
    birthDate: '1987',
    avatarEmoji: '👑',
    pace: 80,
    shooting: 90,
    passing: 92,
    dribbling: 93,
    defending: 32,
    physical: 60
  },
  {
    id: 'st-cr7',
    name: 'C. Ronaldo',
    position: 'Atacante',
    rarity: 'Lendário',
    number: '7',
    overall: 91,
    selection: 'Portugal',
    selectionFlag: '🇵🇹',
    weight: '83 kg',
    height: '1.87 m',
    birthDate: '1985',
    avatarEmoji: '💪',
    pace: 81,
    shooting: 93,
    passing: 79,
    dribbling: 84,
    defending: 35,
    physical: 75
  },
  {
    id: 'st-alisson',
    name: 'Alisson Becker',
    position: 'Goleiro',
    rarity: 'Raro',
    number: '1',
    overall: 88,
    selection: 'Brasil',
    selectionFlag: '🇧🇷',
    weight: '91 kg',
    height: '1.93 m',
    birthDate: '1992',
    avatarEmoji: '🧤',
    pace: 86,
    shooting: 89,
    passing: 84,
    dribbling: 87,
    defending: 48,
    physical: 85
  },
  {
    id: 'st-casemiro',
    name: 'Casemiro',
    position: 'Meio-campo',
    rarity: 'Comum',
    number: '5',
    overall: 78,
    selection: 'Brasil',
    selectionFlag: '🇧🇷',
    weight: '84 kg',
    height: '1.85 m',
    birthDate: '1992',
    avatarEmoji: '🛡️',
    pace: 61,
    shooting: 71,
    passing: 74,
    dribbling: 70,
    defending: 82,
    physical: 84
  }
];

// Seed initial state in localStorage if empty
export function initDatabase() {
  if (!localStorage.getItem('ac_users')) {
    const initialUsers: User[] = [
      {
        id: 'u-comprador',
        name: 'João Silva',
        email: 'comprador@albumconectado.com',
        role: 'comprador',
        createdAt: '01/06/2025',
        stickersCount: 2
      },
      {
        id: 'u-maria',
        name: 'Maria Souza',
        email: 'maria@gmail.com',
        role: 'comprador',
        createdAt: '03/06/2025',
        stickersCount: 1
      },
      {
        id: 'u-carlos',
        name: 'Carlos Lima',
        email: 'carlos@outlook.com',
        role: 'comprador',
        createdAt: '30/05/2025',
        stickersCount: 0
      },
      {
        id: 'u-admin',
        name: 'Administrador Principal',
        email: 'admin@albumconectado.com',
        role: 'admin',
        createdAt: '01/05/2025',
        stickersCount: 0
      }
    ];
    localStorage.setItem('ac_users', JSON.stringify(initialUsers));
  }

  if (!localStorage.getItem('ac_invoices')) {
    const initialInvoices: Invoice[] = [
      {
        id: 'asaas-101',
        userName: 'João Silva',
        userEmail: 'comprador@albumconectado.com',
        value: 5.00,
        method: 'PIX',
        status: 'Pago',
        date: '04/06/2025'
      },
      {
        id: 'asaas-102',
        userName: 'Maria Souza',
        userEmail: 'maria@gmail.com',
        value: 5.00,
        method: 'PIX',
        status: 'Pendente',
        date: '05/06/2025'
      },
      {
        id: 'asaas-103',
        userName: 'Carlos Lima',
        userEmail: 'carlos@outlook.com',
        value: 5.00,
        method: 'PIX',
        status: 'Vencido',
        date: '01/06/2025'
      }
    ];
    localStorage.setItem('ac_invoices', JSON.stringify(initialInvoices));
  }

  if (!localStorage.getItem('ac_user_stickers')) {
    const initialUserStickers: UserSticker[] = [
      // João Silva has 2 stickers initially: 1 Comum (Rodrigo), 1 Raro (Vinicius Jr.)
      { userId: 'u-comprador', stickerId: 'st-rodri', acquiredAt: '04/06/2025 14:15' },
      { userId: 'u-comprador', stickerId: 'st-vini', acquiredAt: '04/06/2025 14:26' },
      // Maria Souza has 1 Comum sticker
      { userId: 'u-maria', stickerId: 'st-casemiro', acquiredAt: '05/06/2025 10:12' }
    ];
    localStorage.setItem('ac_user_stickers', JSON.stringify(initialUserStickers));
  }
}

// Users methods
export function getUsers(): User[] {
  initDatabase();
  const data = localStorage.getItem('ac_users');
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users: User[]) {
  localStorage.setItem('ac_users', JSON.stringify(users));
}

export function registerUser(name: string, email: string): User | null {
  const users = getUsers();
  const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) return null;

  const newUser: User = {
    id: `u-${Date.now()}`,
    name,
    email,
    role: 'comprador',
    createdAt: new Date().toLocaleDateString('pt-BR'),
    stickersCount: 0
  };

  users.push(newUser);
  saveUsers(users);
  return newUser;
}

// Invoices methods
export function getInvoices(): Invoice[] {
  initDatabase();
  const data = localStorage.getItem('ac_invoices');
  return data ? JSON.parse(data) : [];
}

export function saveInvoices(invoices: Invoice[]) {
  localStorage.setItem('ac_invoices', JSON.stringify(invoices));
}

export function addInvoice(userName: string, userEmail: string, value: number = 5.00): Invoice {
  const invoices = getInvoices();
  const newInvoice: Invoice = {
    id: `asaas-${Math.floor(100000 + Math.random() * 900000)}`,
    userName,
    userEmail,
    value,
    method: 'PIX',
    status: 'Pendente',
    date: new Date().toLocaleDateString('pt-BR')
  };
  invoices.unshift(newInvoice);
  saveInvoices(invoices);
  return newInvoice;
}

export function updateInvoiceStatus(id: string, status: 'Pago' | 'Pendente' | 'Vencido') {
  const invoices = getInvoices();
  const index = invoices.findIndex(inv => inv.id === id);
  if (index !== -1) {
    invoices[index].status = status;
    saveInvoices(invoices);
  }
}

// User stickers
export function getUserStickers(): UserSticker[] {
  initDatabase();
  const data = localStorage.getItem('ac_user_stickers');
  return data ? JSON.parse(data) : [];
}

export function saveUserStickers(ust: UserSticker[]) {
  localStorage.setItem('ac_user_stickers', JSON.stringify(ust));
}

export function getStickersForUser(userId: string): Sticker[] {
  const allUserStickers = getUserStickers();
  const userStickers = allUserStickers.filter(us => us.userId === userId);
  return userStickers.map(us => {
    return BASE_STICKERS.find(s => s.id === us.stickerId);
  }).filter(Boolean) as Sticker[];
}

export function addUserSticker(userId: string, stickerId: string) {
  const allUserStickers = getUserStickers();
  
  // Create mapping
  allUserStickers.push({
    userId,
    stickerId,
    acquiredAt: new Date().toLocaleString('pt-BR')
  });
  saveUserStickers(allUserStickers);

  // Update counts on user
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex].stickersCount = allUserStickers.filter(us => us.userId === userId).length;
    saveUsers(users);
  }
}
