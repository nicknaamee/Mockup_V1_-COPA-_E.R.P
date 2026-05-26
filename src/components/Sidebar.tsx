/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  LayoutDashboard, 
  FolderOpen, 
  Calendar, 
  CreditCard, 
  Megaphone, 
  Settings, 
  ShieldCheck, 
  Menu, 
  X,
  ChevronRight
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ currentView, onViewChange, isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard' as ViewType, name: 'Dashboard', icon: LayoutDashboard },
    { id: 'digital_repository' as ViewType, name: 'Repositorio Digital', icon: FolderOpen },
    { id: 'shifts_control' as ViewType, name: 'Control de Turnos', icon: Calendar },
    { id: 'payroll_sii' as ViewType, name: 'Remuneraciones y SII', icon: CreditCard },
    { id: 'announcements' as ViewType, name: 'Anuncios', icon: Megaphone },
  ];

  const handleItemClick = (viewId: ViewType) => {
    onViewChange(viewId);
    if (window.innerWidth < 1280) {
      onToggle(); // Close sidebar on mobile/tablet after selection
    }
  };

  return (
    <>
      {/* Mobile/Overlay backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 xl:hidden backdrop-blur-sm"
          onClick={onToggle}
        />
      )}

      <aside 
        id="side-navigation"
        className={`fixed left-0 top-0 h-screen w-[280px] bg-surface-container-low border-r border-outline-variant/30 flex flex-col pt-6 pb-6 px-4 z-50 transition-transform duration-300 xl:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-inverse-primary flex items-center justify-center shadow-md">
              <span className="font-headline font-bold text-on-primary text-xl tracking-tight">C</span>
            </div>
            <span className="font-headline text-2xl font-bold text-primary tracking-tight">Copa ERP</span>
          </div>
          <button 
            onClick={onToggle} 
            className="xl:hidden text-on-surface-variant hover:text-on-surface p-1 rounded-md hover:bg-surface-container-highest transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Profile Header */}
        <div className="mb-6 flex items-center gap-4 p-3 rounded-xl bg-surface-container border border-outline-variant/20 hover:border-outline-variant/40 transition-all">
          <div className="w-12 h-12 rounded-xl bg-surface-variant flex items-center justify-center overflow-hidden border border-outline-variant/40 shadow-inner relative group">
            <img 
              alt="Carlos Ruiz" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-secondary rounded-full border-2 border-surface-container" />
          </div>
          <div className="overflow-hidden">
            <h2 className="font-headline font-bold text-primary tracking-tight truncate">Carlos Ruiz</h2>
            <p className="text-xs text-on-surface-variant font-medium truncate">Administrativo</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 flex-grow">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive 
                    ? 'border-l-4 border-primary bg-gradient-to-r from-primary/10 to-transparent text-primary font-bold' 
                    : 'text-on-surface-variant font-medium hover:bg-surface-container-highest hover:text-on-surface hover:translate-x-1'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-on-surface transition-colors'} />
                <span className="text-sm font-sans tracking-wide">{item.name}</span>
                {!isActive && (
                  <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-on-surface-variant" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Link - Configuración */}
        <div className="mt-auto flex flex-col gap-3 pt-4 border-t border-outline-variant/20">
          <button
            onClick={() => handleItemClick('config')}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === 'config' 
                ? 'border-l-4 border-primary bg-gradient-to-r from-primary/10 to-transparent text-primary font-bold' 
                : 'text-on-surface-variant font-medium hover:bg-surface-container-highest hover:text-on-surface hover:translate-x-1'
            }`}
          >
            <Settings size={20} className={currentView === 'config' ? 'text-primary' : 'text-on-surface-variant group-hover:text-on-surface'} />
            <span className="text-sm tracking-wide">Configuración</span>
          </button>

          {/* Safe Badge */}
          <div className="px-4 py-3 rounded-xl bg-surface-container-highest/60 border border-outline-variant/30 flex items-center gap-2.5 shadow-sm">
            <ShieldCheck size={18} className="text-primary animate-pulse" />
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-primary font-bold tracking-wider uppercase">AES-256 Protected</span>
              <span className="text-[9px] text-on-surface-variant font-mono">Control de acceso activo</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
