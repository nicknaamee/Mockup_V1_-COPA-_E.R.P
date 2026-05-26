/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Document {
  id: string;
  name: string;
  fileType: 'pdf' | 'jpg' | 'png';
  rut: string;
  date: string;
  amount: number;
  status: 'AES_256' | 'SII_VALIDATED' | 'REJECTED' | 'PENDING';
  size: string;
  processed: boolean;
  progress: number;
}

export interface Shift {
  id: string;
  employeeName: string;
  role: string;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  dayIndex: number; // 0 to 6 (Monday to Sunday)
  category: 'Mantenimiento' | 'Soporte' | 'Supervisor' | 'Retén';
  status: 'SII_OK' | 'PENDING' | 'REJECTED';
}

export interface Boleta {
  id: string;
  prestador: string;
  rut: string;
  fechaEmision: string;
  montoBruto: number;
  estadoSII: 'Validada' | 'Pendiente' | 'Rechazada';
}

export interface Announcement {
  id: string;
  title: string;
  category: string;
  date: string;
  content: string;
}

export interface ActivityLog {
  id: string;
  employeeName: string;
  action: string;
  fileName?: string;
  timestamp: string;
}

export type ViewType = 'dashboard' | 'digital_repository' | 'shifts_control' | 'payroll_sii' | 'announcements' | 'config';
