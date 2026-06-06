/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page = 
  | 'landing' 
  | 'login' 
  | 'dashboard-comprador' 
  | 'pagamento' 
  | 'revelacao' 
  | 'admin';

export type Rarity = 'Comum' | 'Raro' | 'Lendário';

export interface Sticker {
  id: string;
  name: string;
  position: string;
  rarity: Rarity;
  number: string;
  overall: number;
  selection: string;      // E.g. "Brasil"
  selectionFlag: string;  // E.g. "🇧🇷"
  weight: string;         // E.g. "68 kg"
  height: string;         // E.g. "1.75 m"
  birthDate: string;      // E.g. "1992"
  avatarEmoji: string; // Soccer emoji or dynamic icon representation
  pace?: number;
  shooting?: number;
  passing?: number;
  dribbling?: number;
  defending?: number;
  physical?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'comprador' | 'admin';
  createdAt: string;
  stickersCount: number;
}

export interface Invoice {
  id: string;
  userName: string;
  userEmail: string;
  value: number;
  method: 'PIX';
  status: 'Pago' | 'Pendente' | 'Vencido';
  date: string;
  timeRemaining?: number; // count in seconds
}

export interface UserSticker {
  userId: string;
  stickerId: string;
  acquiredAt: string;
}
