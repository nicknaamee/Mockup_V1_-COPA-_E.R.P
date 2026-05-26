/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Clock, 
  ShieldAlert, 
  CheckCircle, 
  Plus,
  User,
  Tags,
  Badge,
  X,
  Briefcase,
  HelpCircle,
  Wrench,
  Headphones,
  UserCheck
} from 'lucide-react';
import { Shift, ActivityLog } from '../types';

interface ShiftsViewProps {
  shifts: Shift[];
  onAddShift: (shift: Shift) => void;
  onDeleteShift: (id: string) => void;
  searchText: string;
}

export default function ShiftsView({ shifts, onAddShift, onDeleteShift, searchText }: ShiftsViewProps) {
  const [viewMode, setViewMode] = useState<'semana' | 'mes'>('semana');
  const [weekOffset, setWeekOffset] = useState(0);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Shift Form State
  const [employeeName, setEmployeeName] = useState('');
  const [role, setRole] = useState('');
  const [category, setCategory] = useState<'Mantenimiento' | 'Soporte' | 'Supervisor' | 'Retén'>('Mantenimiento');
  const [dayIndex, setDayIndex] = useState(0);
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('15:00');

  const baseHour = 8; // Starting hour of the grid row layout
  const rowHeight = 60; // Row height in pixels matching calendar cells

  const daysList = [
    { name: 'Lun', dateNum: 16, key: 'lunes' },
    { name: 'Mar', dateNum: 17, key: 'martes' },
    { name: 'Mié', dateNum: 18, key: 'miercoles', isToday: true }, // Wednesday marked as today visual indicator
    { name: 'Jue', dateNum: 19, key: 'jueves' },
    { name: 'Vie', dateNum: 20, key: 'viernes' },
    { name: 'Sáb', dateNum: 21, key: 'sabado', isWeekend: true },
    { name: 'Dom', dateNum: 22, key: 'domingo', isWeekend: true },
  ];

  const categories = {
    Mantenimiento: { color: 'border-primary text-primary bg-primary/10 hover:bg-primary/20', icon: Wrench },
    Soporte: { color: 'border-secondary text-secondary bg-secondary/10 hover:bg-secondary/20', icon: Headphones },
    Supervisor: { color: 'border-tertiary text-tertiary bg-tertiary/10 hover:bg-tertiary/20', icon: UserCheck },
    Retén: { color: 'border-error text-error bg-error/10 hover:bg-error/20', icon: ShieldAlert }
  };

  // Helper to parse HH:MM to decimal hours (e.g. "09:30" -> 9.5)
  const timeToDecimal = (timeStr: string) => {
    const [h, m] = timeStr.split(':').map(Number);
    return h + (m || 0) / 60;
  };

  const handleCreateShift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!employeeName || !role) return;

    const newShift: Shift = {
      id: `#SRV-${Math.floor(Math.random() * 9000) + 1000}`,
      employeeName,
      role,
      startTime,
      endTime,
      dayIndex: Number(dayIndex),
      category,
      status: 'SII_OK'
    };

    onAddShift(newShift);
    setIsAddOpen(false);
    
    // Clear Form
    setEmployeeName('');
    setRole('');
    setCategory('Mantenimiento');
    setDayIndex(0);
    setStartTime('09:00');
    setEndTime('15:00');
  };

  // Search Filter
  const filteredShifts = shifts.filter(s => 
    searchText === '' ||
    s.employeeName.toLowerCase().includes(searchText.toLowerCase()) ||
    s.role.toLowerCase().includes(searchText.toLowerCase()) ||
    s.category.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20 relative">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline font-semibold text-3xl text-on-surface tracking-tight">Control de Turnos y Jornada</h1>
          <p className="text-xs font-sans text-on-surface-variant font-medium mt-1">Gestión y visualización de la programación operativa semanal (RUT, Rol, SII OK).</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Picker trigger */}
          <div className="flex items-center bg-surface-container border border-outline-variant/30 rounded-xl overflow-hidden p-1 shadow-sm select-none">
            <button 
              onClick={() => setWeekOffset(prev => prev - 1)}
              className="p-1.5 rounded-lg hover:bg-surface-container-highest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="px-3 py-1 flex items-center gap-2 border-x border-outline-variant/15 text-xs">
              <Calendar size={14} className="text-primary" />
              <span className="font-mono font-bold tracking-wide text-on-surface text-[11px]">
                {weekOffset === 0 ? '16 - 22 OCT, 2023' : `${16 + weekOffset * 7} - ${22 + weekOffset * 7} OCT, 2023`}
              </span>
            </div>
            <button 
              onClick={() => setWeekOffset(prev => prev + 1)}
              className="p-1.5 rounded-lg hover:bg-surface-container-highest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Toggle buttons */}
          <div className="hidden sm:flex bg-surface-container border border-outline-variant/30 p-1.5 rounded-xl shadow-sm">
            <button 
              onClick={() => setViewMode('semana')}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                viewMode === 'semana' 
                  ? 'bg-surface-container-highest text-on-surface shadow-inner' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Semana
            </button>
            <button 
              onClick={() => setViewMode('mes')}
              className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                viewMode === 'mes' 
                  ? 'bg-surface-container-highest text-on-surface shadow-inner' 
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Mes
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'mes' ? (
        /* Simple monthly representation if month active */
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-8 text-center shadow-md">
          <Calendar size={48} className="mx-auto text-primary opacity-45 mb-4" />
          <h3 className="font-headline font-semibold text-lg text-on-surface">Planificación Mensual Activa</h3>
          <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-2">
            El sistema se encuentra configurado para la visualización semanal densa. Mude al modo "Semana" para gestionar horas detalladas.
          </p>
          <button 
            onClick={() => setViewMode('semana')}
            className="mt-4 px-4 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold transition-all"
          >
            Volver a Semana
          </button>
        </div>
      ) : (
        /* High-Fidelity Calendar Weekly planner grid */
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl shadow-md overflow-hidden flex flex-col relative">
          
          {/* Calendar Headers */}
          <div className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] border-b border-outline-variant/25 bg-surface-container-high sticky top-0 z-25 select-none">
            <div className="p-3 border-r border-outline-variant/15 flex items-end justify-center">
              <span className="font-mono text-[9px] text-on-surface-variant/70 font-semibold uppercase">{new Date().getTimezoneOffset() === 240 ? 'GMT-4' : 'CLST'}</span>
            </div>

            {daysList.map((day) => {
              const adjustedDate = day.dateNum + weekOffset * 7;
              return (
                <div 
                  key={day.key} 
                  className={`p-3 text-center border-r border-outline-variant/15 relative last:border-r-0 ${
                    day.isToday ? 'bg-primary/5' : ''
                  } ${day.isWeekend ? 'bg-surface-container-low/40' : ''}`}
                >
                  <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${
                    day.isToday ? 'text-secondary' : 'text-on-surface-variant/70'
                  }`}>
                    {day.name}
                  </span>
                  <span className={`font-headline text-lg font-bold block mt-1 ${
                    day.isToday ? 'text-white' : 'text-on-surface'
                  }`}>
                    {adjustedDate > 0 ? adjustedDate : 30 + adjustedDate}
                  </span>

                  {day.isToday && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-secondary w-1/2 mx-auto rounded-t-full shadow-[0_-2px_6px_rgba(76,215,246,0.5)]" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Calendar Body */}
          <div className="h-[560px] overflow-y-auto relative bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCA1OS41aDEwMDAwIiBzdHJva2U9IiM0MjQ3NTQiIHN0cm9rZS1vcGFjaXR5PSIwLjE1IiBmaWxsPSJub25lIi8+PC9zdmc+')] bg-local">
            <div className="grid grid-cols-[60px_1fr_1fr_1fr_1fr_1fr_1fr_1fr] relative min-h-[660px]">
              
              {/* Hour Labels Column */}
              <div className="border-r border-outline-variant/15 bg-surface-container-low/80 backdrop-blur-sm relative z-10 flex flex-col pt-3">
                {Array.from({ length: 11 }, (_, i) => {
                  const hour = baseHour + i;
                  return (
                    <div key={hour} className="h-[60px] flex items-start justify-center pr-2 select-none">
                      <span className="font-mono text-[10px] text-on-surface-variant/50 font-medium -translate-y-2.5">
                        {hour.toString().padStart(2, '0')}:00
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Day Grid Rows & Blocks */}
              {Array.from({ length: 7 }, (_, dayIdx) => {
                // Get shifts belonging to this day
                const dayShifts = filteredShifts.filter(s => s.dayIndex === dayIdx);
                const isToday = dayIdx === 2; // Wednesday is today
                
                return (
                  <div 
                    key={dayIdx} 
                    className={`relative border-r border-outline-variant/15 last:border-r-0 ${
                      isToday ? 'bg-primary/5' : ''
                    }`}
                  >
                    {dayShifts.map((shift) => {
                      const decimalStart = timeToDecimal(shift.startTime);
                      const decimalEnd = timeToDecimal(shift.endTime);
                      
                      // Bound times between visual window limits
                      const constrainedStart = Math.max(baseHour, decimalStart);
                      const constrainedEnd = Math.min(baseHour + 11, decimalEnd);
                      
                      const topOffset = (constrainedStart - baseHour) * rowHeight;
                      const heightOffset = (constrainedEnd - constrainedStart) * rowHeight;

                      const catConfig = categories[shift.category] || categories.Mantenimiento;
                      const CatIcon = catConfig.icon;

                      return (
                        <div 
                          key={shift.id}
                          className={`absolute left-1 right-1 rounded-xl p-2.5 border-l-[3px] shadow-sm flex flex-col justify-between transition-all hover:scale-[1.01] hover:z-20 cursor-pointer backdrop-blur-[2.5px] group ${catConfig.color}`}
                          style={{
                            top: `${topOffset}px`,
                            height: `${heightOffset}px`,
                          }}
                        >
                          <div className="min-h-0">
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-[10px] font-mono font-bold tracking-wide">
                                {shift.startTime} - {shift.endTime}
                              </span>
                              
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onDeleteShift(shift.id);
                                }}
                                className="text-on-surface-variant/40 hover:text-error opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all"
                                title="Eliminar Turno"
                              >
                                <X size={11} />
                              </button>
                            </div>

                            <p className="text-xs font-bold font-sans text-on-surface truncate mt-1">
                              {shift.employeeName}
                            </p>
                            
                            <p className="text-[10px] font-medium text-on-surface-variant/80 flex items-center gap-1.5 mt-1.5 leading-snug">
                              <CatIcon size={11} className="shrink-0" />
                              <span className="truncate">{shift.role}</span>
                            </p>
                          </div>

                          {/* SII Verification Indicator Inside Card */}
                          {shift.status === 'SII_OK' && heightOffset > 90 && (
                            <div className="inline-flex self-start items-center gap-1 px-1.5 py-0.5 rounded bg-surface/50 border border-outline-variant/30 mt-1 select-none">
                              <CheckCircle size={9} className="text-secondary" />
                              <span className="text-[8px] font-mono font-bold text-on-surface-variant">SII OK</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button 
        onClick={() => setIsAddOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-primary hover:bg-opacity-90 hover:-translate-y-0.5 text-on-primary rounded-full pl-5 pr-6 py-3.5 shadow-lg flex items-center gap-2.5 transform duration-200 select-none group focus:outline-none cursor-pointer"
        title="Asignar Nuevo Turno"
      >
        <Plus size={18} className="group-hover:rotate-90 transition-transform duration-200" />
        <span className="text-xs font-semibold uppercase tracking-wide font-mono">Asignar Nuevo Turno</span>
      </button>

      {/* Slide-over/Dialog modal for shift creation */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant/50 max-w-md w-full rounded-2xl overflow-hidden shadow-2xl animate-in scale-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center select-none">
              <h3 className="font-headline font-bold text-on-surface flex items-center gap-2">
                <Plus size={16} className="text-primary animate-pulse" />
                Asignar Nuevo Turno
              </h3>
              <button 
                onClick={() => setIsAddOpen(false)}
                className="text-on-surface-variant hover:text-on-surface border border-outline-variant/30 p-1.5 rounded-lg hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <form onSubmit={handleCreateShift} className="p-6 space-y-4">
              
              {/* Employee selection */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Empleado</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40"><User size={14} /></span>
                  <input
                    type="text"
                    required
                    value={employeeName}
                    onChange={(e) => setEmployeeName(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-on-surface placeholder:text-on-surface-variant/35 focus:outline-none focus:border-primary/50"
                    placeholder="Ej. Ana María Silva"
                  />
                </div>
              </div>

              {/* Position role */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Rol / Función</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40"><Briefcase size={14} /></span>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-on-surface placeholder:text-on-surface-variant/35 focus:outline-none focus:border-primary/50"
                    placeholder="Ej. Desarrollador Senior / Retén T1"
                  />
                </div>
              </div>

              {/* Day selection */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Día de la Semana</label>
                <select 
                  value={dayIndex}
                  onChange={(e) => setDayIndex(Number(e.target.value))}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-medium text-on-surface focus:outline-none focus:border-primary/50 cursor-pointer"
                >
                  <option value={0}>Lunes (16 OCT)</option>
                  <option value={1}>Martes (17 OCT)</option>
                  <option value={2}>Miércoles (18 OCT - HOY)</option>
                  <option value={3}>Jueves (19 OCT)</option>
                  <option value={4}>Viernes (20 OCT)</option>
                  <option value={5}>Sábado (21 OCT)</option>
                  <option value={6}>Domingo (22 OCT)</option>
                </select>
              </div>

              {/* Category selector */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Categoría de Turno</label>
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px] font-bold">
                  {Object.keys(categories).map((catName) => (
                    <button
                      key={catName}
                      type="button"
                      onClick={() => setCategory(catName as any)}
                      className={`py-2 px-3 rounded-lg border text-center transition-all cursor-pointer ${
                        category === catName 
                          ? 'border-primary bg-primary/10 text-primary' 
                          : 'border-outline-variant/20 text-on-surface-variant/70 hover:border-outline-variant hover:text-on-surface'
                      }`}
                    >
                      {catName}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time bounding */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Hora Inicio</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40"><Clock size={13} /></span>
                    <input
                      type="text"
                      required
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-semibold text-on-surface focus:outline-none focus:border-primary/50"
                      placeholder="HH:MM (Ej. 08:30)"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/85">Hora Término</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40"><Clock size={13} /></span>
                    <input
                      type="text"
                      required
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-semibold text-on-surface focus:outline-none focus:border-primary/50"
                      placeholder="HH:MM (Ej. 17:00)"
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="px-1 py-3.5 border-t border-outline-variant/20 bg-surface-container-low/40 flex justify-end gap-3 mt-4">
                <button 
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="border border-outline-variant/30 hover:bg-surface-container-highest transition-all px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="bg-primary text-on-primary hover:bg-opacity-90 transition-all font-bold px-4 py-2 rounded-xl text-xs select-none shadow-md cursor-pointer"
                >
                  Asignar Turno
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
