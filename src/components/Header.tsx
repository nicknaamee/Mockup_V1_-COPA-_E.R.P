/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  Search, 
  Bell, 
  Store, 
  ChevronDown, 
  Command,
  CheckCircle,
  X,
  AlertTriangle,
  FileDown
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
  selectedBranch: string;
  onBranchChange: (branch: string) => void;
  searchText: string;
  onSearchChange: (text: string) => void;
}

export default function Header({ 
  onToggleSidebar, 
  selectedBranch, 
  onBranchChange, 
  searchText, 
  onSearchChange 
}: HeaderProps) {
  const [showBranches, setShowBranches] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      title: 'Validación SII Fallida',
      message: 'Factura F-3492 rechazada por inconsistencia de montos.',
      time: 'Hace 2 horas',
      type: 'error',
      unread: true
    },
    {
      id: 'n2',
      title: 'Nuevo anuncio publicado',
      message: 'RRHH actualizó las directrices de la política de teletrabajo.',
      time: 'Hace 2 horas',
      type: 'info',
      unread: true
    },
    {
      id: 'n3',
      title: 'Turno Aprobado',
      message: 'Ana Silva aprobó la solicitud de turno de J. Gómez.',
      time: 'Hace 45 min',
      type: 'success',
      unread: false
    }
  ]);

  const branchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (branchRef.current && !branchRef.current.contains(event.target as Node)) {
        setShowBranches(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const removeNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const branches = ['Sucursal Principal', 'Sucursal Centro', 'Sucursal Norte', 'Sucursal Sur'];

  return (
    <header className="fixed top-0 right-0 w-xl:w-[calc(100%-280px)] xl:left-[280px] left-0 h-topbar-height bg-surface/80 backdrop-blur-md border-b border-outline-variant/30 flex justify-between items-center px-6 z-40">
      {/* Search Bar & Hamburger */}
      <div className="flex items-center gap-4 flex-1 max-w-lg">
        <button 
          onClick={onToggleSidebar}
          className="xl:hidden p-2 text-on-surface-variant hover:text-on-surface rounded-xl hover:bg-surface-container-highest transition-colors"
          title="Abrir menú"
        >
          <Menu size={22} />
        </button>

        {/* Global Filter Bar */}
        <div className="relative flex-1 group hidden sm:block">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors pointer-events-none">
            <Search size={18} />
          </span>
          <input 
            type="text"
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-surface-container-highest/60 border border-outline-variant/30 rounded-xl py-2 pl-11 pr-14 text-sm font-sans text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/60 transition-all font-medium"
            placeholder="Buscar documentos, RUT, empleados o turnos..."
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 select-none pointer-events-none">
            <kbd className="font-mono text-[9px] text-on-surface-variant/60 border border-outline-variant/40 rounded px-1 bg-surface-container-lowest">⌘</kbd>
            <kbd className="font-mono text-[9px] text-on-surface-variant/60 border border-outline-variant/40 rounded px-1 bg-surface-container-lowest">K</kbd>
          </div>
        </div>
      </div>

      {/* Trailing Actions */}
      <div className="flex items-center gap-4">
        {/* Branch Menu Selection */}
        <div className="relative font-sans" ref={branchRef}>
          <button 
            onClick={() => setShowBranches(!showBranches)}
            className="flex items-center gap-2 bg-surface-container-low border border-outline-variant/30 px-3.5 py-1.5 rounded-full hover:bg-surface-container transition-all text-xs font-semibold select-none shadow-sm text-on-surface cursor-pointer"
          >
            <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_rgba(76,215,246,0.5)] ${selectedBranch === 'Sucursal Principal' ? 'bg-secondary' : 'bg-primary'}`} />
            <span className="tracking-wide">{selectedBranch}</span>
            <ChevronDown size={14} className={`text-on-surface-variant transition-transform duration-250 ${showBranches ? 'rotate-180' : ''}`} />
          </button>

          {showBranches && (
            <div className="absolute right-0 mt-2 w-52 bg-surface-container-high border border-outline-variant/50 rounded-xl shadow-xl overflow-hidden z-50">
              <div className="p-2 border-b border-outline-variant/30 bg-surface-container-low">
                <span className="text-[10px] font-mono font-bold uppercase text-on-surface-variant tracking-wider block px-2 py-1">Seleccionar Sucursal</span>
              </div>
              <ul className="py-1">
                {branches.map(b => (
                  <li key={b}>
                    <button
                      onClick={() => {
                        onBranchChange(b);
                        setShowBranches(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-medium flex items-center justify-between transition-colors ${
                        selectedBranch === b 
                          ? 'bg-primary/10 text-primary font-bold' 
                          : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                      }`}
                    >
                      <span>{b}</span>
                      {selectedBranch === b && <div className="w-1.5 h-1.5 bg-primary rounded-full" />}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Notification Bell Menu */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 rounded-xl flex items-center justify-center border border-outline-variant/20 hover:bg-surface-container-highest/80 transition-colors text-on-surface-variant hover:text-on-surface relative cursor-pointer"
            title="Centro de Alertas"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border border-surface" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-surface-container-high border border-outline-variant/50 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in duration-100">
              <div className="sticky top-0 bg-surface-container-low px-4 py-3 border-b border-outline-variant/30 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">Notificaciones</span>
                  {unreadCount > 0 && (
                    <span className="bg-error/15 text-error px-1.5 py-0.5 rounded text-[10px] font-bold">{unreadCount} nuevas</span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllRead}
                    className="text-[11px] text-primary hover:underline font-medium"
                  >
                    Marcar leído
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-outline-variant/20">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-on-surface-variant">
                    No tienes alertas recientes.
                  </div>
                ) : (
                  notifications.map(notif => (
                    <div 
                      key={notif.id}
                      className={`p-3.5 flex items-start gap-2.5 hover:bg-surface-container transition-colors ${
                        notif.unread ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="mt-0.5">
                        {notif.type === 'error' ? (
                          <AlertTriangle size={15} className="text-error" />
                        ) : notif.type === 'success' ? (
                          <CheckCircle size={15} className="text-secondary" />
                        ) : (
                          <Store size={15} className="text-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-1">
                          <p className={`text-xs font-bold ${notif.unread ? 'text-on-surface' : 'text-on-surface-variant'}`}>{notif.title}</p>
                          <span className="text-[9px] text-on-surface-variant/60 font-mono whitespace-nowrap">{notif.time}</span>
                        </div>
                        <p className="text-[11px] text-on-surface-variant/80 mt-1 leading-normal">{notif.message}</p>
                      </div>
                      <button 
                        onClick={(e) => removeNotification(notif.id, e)}
                        className="text-on-surface-variant/30 hover:text-on-surface-variant p-0.5 rounded"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
