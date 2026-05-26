/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Users, 
  FileText, 
  CalendarCheck, 
  AlertTriangle, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Upload, 
  CheckCircle2, 
  TrendingUp,
  Megaphone,
  History,
  FileDown
} from 'lucide-react';
import { ViewType, Document, ActivityLog } from '../types';

interface DashboardViewProps {
  onViewChange: (view: ViewType) => void;
  documents: Document[];
  activityLogs: ActivityLog[];
}

export default function DashboardView({ onViewChange, documents, activityLogs }: DashboardViewProps) {
  const [chartFilter, setChartFilter] = useState<'mes' | 'semana'>('semana');

  // Chart data for week
  const weekData: { label: string; value: number; highlight: boolean; weekend?: boolean }[] = [
    { label: 'Lun', value: 400, highlight: false },
    { label: 'Mar', value: 650, highlight: false },
    { label: 'Mié', value: 850, highlight: true }, // Current active day represented
    { label: 'Jue', value: 500, highlight: false },
    { label: 'Vie', value: 900, highlight: false },
    { label: 'Sáb', value: 155, highlight: false, weekend: true },
    { label: 'Dom', value: 50, highlight: false, weekend: true },
  ];

  // Chart data for month (simulated values)
  const monthData: { label: string; value: number; highlight: boolean; weekend?: boolean }[] = [
    { label: 'Sem 1', value: 1540, highlight: false },
    { label: 'Sem 2', value: 2450, highlight: false },
    { label: 'Sem 3', value: 3100, highlight: true },
    { label: 'Sem 4', value: 2120, highlight: false }
  ];

  const currentChartData = chartFilter === 'semana' ? weekData : monthData;
  const maxVal = Math.max(...currentChartData.map(d => d.value));

  // Dynamic values derived from state
  const totalEmployees = 1248;
  const processedDocsCount = documents.filter(d => d.processed).length;
  const indexingCountStr = documents.filter(d => !d.processed).length;
  
  return (
    <div className="space-y-6 pb-10">
      {/* View Title */}
      <div>
        <h1 className="font-headline font-semibold text-3xl text-on-surface tracking-tight">Resumen Ejecutivo</h1>
        <p className="text-sm font-sans text-on-surface-variant font-medium mt-1">Vista general del rendimiento del sistema y operaciones recientes.</p>
      </div>

      {/* KPI Cards Grid (Bento Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 - Employees */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 relative overflow-hidden group hover:border-primary/50 transition-all shadow-md">
          {/* Subtle beveled edge on hover */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Total Empleados Activos</span>
              <h3 className="font-headline font-bold text-4xl text-primary mt-2">1,248</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/25">
              <Users size={18} />
            </div>
          </div>
          
          {/* Mini Sparkline Chart */}
          <div className="h-8 flex items-end gap-1 opacity-70 mt-4 select-none">
            <div className="w-full bg-primary/20 h-[20%] rounded-sm" />
            <div className="w-full bg-primary/30 h-[40%] rounded-sm" />
            <div className="w-full bg-primary/40 h-[30%] rounded-sm" />
            <div className="w-full bg-primary/50 h-[60%] rounded-sm" />
            <div className="w-full bg-primary/60 h-[50%] rounded-sm" />
            <div className="w-full bg-primary/80 h-[80%] rounded-sm" />
            <div className="w-full bg-primary h-[100%] rounded-sm shadow-[0_0_8px_rgba(173,198,255,0.4)]" />
          </div>
        </div>

        {/* KPI 2 - Docs */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 relative overflow-hidden group hover:border-secondary/50 transition-all shadow-md">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Doc. Indexados (Mes)</span>
              <h3 className="font-headline font-bold text-4xl text-secondary mt-2">4,592</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/25">
              <FileText size={18} />
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4">
            <span className="bg-surface-container-lowest border border-outline-variant/30 px-2 py-1 rounded-md flex items-center gap-1.5 text-[10px] font-mono font-bold text-on-surface-variant/90 shadow-sm">
              <ShieldCheck size={12} className="text-secondary" />
              AES-256 Protected
            </span>
          </div>
        </div>

        {/* KPI 3 - Shifts */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 relative overflow-hidden group hover:border-primary-container/50 transition-all shadow-md">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary-container/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Turnos Cubiertos Hoy</span>
              <h3 className="font-headline font-semibold text-4xl text-on-surface mt-2">98<span className="text-xl font-headline font-bold text-on-surface-variant">%</span></h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary border border-primary-container/25">
              <CalendarCheck size={18} />
            </div>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full bg-surface-container-highest rounded-full h-2 mt-6 overflow-hidden border border-outline-variant/50">
            <div className="bg-primary-container h-full rounded-full transition-all duration-500" style={{ width: '98%' }} />
          </div>
        </div>

        {/* KPI 4 - Alerts */}
        <div className="bg-surface-container border border-error/40 rounded-2xl p-6 relative overflow-hidden group hover:border-error transition-all shadow-md">
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-error/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-0 right-0 w-32 h-32 bg-error/5 rounded-bl-full pointer-events-none" />
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-error uppercase">Alertas SII Pendientes</span>
              <h3 className="font-headline font-bold text-4xl text-error mt-2">03</h3>
            </div>
            <div className="w-10 h-10 rounded-xl bg-error/10 flex items-center justify-center text-error border border-error/25">
              <AlertTriangle size={18} />
            </div>
          </div>

          <button 
            onClick={() => onViewChange('payroll_sii')}
            className="font-mono text-[11px] font-bold text-error tracking-wide hover:text-white mt-4 flex items-center gap-1.5 group/btn border border-error/30 hover:border-error hover:bg-error/10 px-3 py-1.5 rounded-lg transition-all"
          >
            Revisar ahora
            <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Carga de Documentos Chart */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 flex-grow flex flex-col shadow-md">
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <div>
                <h2 className="font-headline font-semibold text-xl text-on-surface">Carga de Documentos</h2>
                <p className="text-xs font-sans text-on-surface-variant font-medium mt-0.5">Volumen procesado semanalmente en el ERP</p>
              </div>

              {/* Weekly/Monthly Filters */}
              <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30 self-start">
                <button 
                  onClick={() => setChartFilter('mes')}
                  className={`px-3 py-1.5 text-xs font-mono font-bold uppercase rounded-lg transition-all select-none ${
                    chartFilter === 'mes' 
                      ? 'bg-surface-container-highest border border-outline-variant/40 text-on-surface' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Mes
                </button>
                <button 
                  onClick={() => setChartFilter('semana')}
                  className={`px-3 py-1.5 text-xs font-mono font-bold uppercase rounded-lg transition-all select-none ${
                    chartFilter === 'semana' 
                      ? 'bg-primary/10 border border-primary/25 text-primary' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Semana
                </button>
              </div>
            </div>

            {/* Custom Responsive Chart Render */}
            <div className="flex-grow flex items-end gap-3 h-64 mt-6 border-b border-l border-outline-variant/30 pb-3 pl-3 relative">
              {/* Y-Axis Labels */}
              <div className="absolute left-[-32px] top-0 bottom-4 flex flex-col justify-between text-[10px] font-mono text-on-surface-variant/70 text-right">
                <span>{chartFilter === 'semana' ? '1k' : '4k'}</span>
                <span>{chartFilter === 'semana' ? '500' : '2k'}</span>
                <span>0</span>
              </div>

              {/* Grid Lines Overlay */}
              <div className="absolute inset-x-0 top-0 bottom-3 flex flex-col justify-between pointer-events-none opacity-10">
                <div className="border-t border-dashed border-on-surface w-full h-0" />
                <div className="border-t border-dashed border-on-surface w-full h-0" />
                <div className="w-full h-0" />
              </div>

              {/* Map bars */}
              {currentChartData.map((d, i) => {
                const percentage = Math.max(10, Math.floor((d.value / maxVal) * 100));
                return (
                  <div key={i} className="flex-1 flex flex-col justify-end h-full items-center relative group">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-surface-container-highest border border-outline-variant/50 text-[10px] font-mono font-bold text-on-surface px-2 py-1 rounded-md z-20 shadow-xl whitespace-nowrap">
                      Regs: {d.value}
                    </div>

                    {/* Bar Element */}
                    <div 
                      className={`w-full rounded-t-lg transition-all duration-500 cursor-pointer ${
                        d.highlight 
                          ? 'bg-gradient-to-t from-primary/35 to-primary shadow-[0_0_12px_rgba(173,198,255,0.4)]' 
                          : d.weekend
                            ? 'bg-surface-container-highest hover:bg-surface-bright border border-outline-variant/20'
                            : 'bg-gradient-to-t from-primary/10 to-primary/60 hover:from-primary/30 hover:to-secondary'
                      }`}
                      style={{ height: `${percentage}%` }}
                    />
                  </div>
                );
              })}
            </div>

            {/* X-Axis Labels */}
            <div className="flex justify-between mt-2 pl-3 text-[10px] font-mono text-on-surface-variant/80">
              {currentChartData.map((d, i) => (
                <span 
                  key={i} 
                  className={`flex-1 text-center font-bold font-mono tracking-wider ${
                    d.highlight ? 'text-primary' : 'text-on-surface-variant/60'
                  }`}
                >
                  {d.label}
                </span>
              ))}
            </div>

            {/* Simulated realtime active document processing state */}
            {indexingCountStr > 0 && (
              <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-primary animate-spin" />
                  <span className="text-xs font-medium text-on-surface">Procesando {indexingCountStr} nuevo(s) documento(s) en Repositorio</span>
                </div>
                <button 
                  onClick={() => onViewChange('digital_repository')}
                  className="text-xs text-primary font-bold hover:underline"
                >
                  Ver Progreso
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Announcements & Activities */}
        <div className="flex flex-col gap-6">
          
          {/* Announcements Short widget */}
          <div className="bg-surface-container border border-outline-variant/30 rounded-2xl overflow-hidden flex flex-col shadow-md">
            <div className="p-4 border-b border-outline-variant/20 bg-surface-container-low flex justify-between items-center">
              <h3 className="font-headline font-bold text-xs uppercase text-on-surface-variant tracking-wider flex items-center gap-2">
                <Megaphone size={14} className="text-secondary" />
                Últimos Anuncios
              </h3>
              <button 
                onClick={() => onViewChange('announcements')}
                className="text-on-surface-variant hover:text-primary transition-colors hover:scale-105 active:scale-95"
                title="Ver todos los anuncios"
              >
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="p-4 flex flex-col gap-4">
              {/* Notice 1 */}
              <div 
                onClick={() => onViewChange('announcements')} 
                className="group cursor-pointer hover:bg-surface-container-high/40 p-2.5 rounded-lg transition-all"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-[10px] font-mono text-on-surface-variant/70">RRHH • Hace 2 horas</span>
                </div>
                <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors leading-tight">Actualización Política de Teletrabajo</h4>
              </div>

              <div className="h-[1px] bg-outline-variant/15" />

              {/* Notice 2 */}
              <div 
                onClick={() => onViewChange('announcements')} 
                className="group cursor-pointer hover:bg-surface-container-high/40 p-2.5 rounded-lg transition-all"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-2 h-2 rounded-full bg-outline" />
                  <span className="text-[10px] font-mono text-on-surface-variant/70">Sistemas • Ayer</span>
                </div>
                <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors leading-tight">Ventana de mantenimiento programada</h4>
              </div>
            </div>
          </div>

          {/* Reciente Activity widget */}
          <div className="bg-surface-container border border-outline-variant/30 rounded-2xl overflow-hidden flex-grow flex flex-col shadow-md">
            <div className="p-4 border-b border-outline-variant/20 bg-surface-container-low">
              <h3 className="font-headline font-bold text-xs uppercase text-on-surface-variant tracking-wider flex items-center gap-2">
                <History size={14} className="text-primary" />
                Actividad Reciente
              </h3>
            </div>

            <div className="p-4 flex flex-col gap-4 relative flex-1 min-h-[220px]">
              {/* Timeline Connector Line */}
              <div className="absolute left-[29px] top-6 bottom-6 w-[1.5px] bg-outline-variant/20 z-0" />

              {activityLogs.slice(0, 3).map((log) => (
                <div key={log.id} className="flex gap-3.5 relative z-10 text-sans">
                  {/* Action Icon */}
                  <div className="w-7 h-7 rounded-lg bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    {log.action.includes('subió') || log.action.includes('Carga') ? (
                      <Upload size={13} className="text-secondary" />
                    ) : log.action.includes('aprobó') || log.action.includes('turno') ? (
                      <CalendarCheck size={13} className="text-primary" />
                    ) : (
                      <AlertTriangle size={13} className="text-error" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-on-surface leading-snug">
                      <span className="font-bold text-white">{log.employeeName}</span> {log.action}{' '}
                      {log.fileName && (
                        <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md border border-primary/10 inline-block align-middle truncate max-w-[130px]" title={log.fileName}>
                          {log.fileName}
                        </span>
                      )}
                    </p>
                    <span className="text-[9px] font-mono text-on-surface-variant/60 block mt-1">{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
