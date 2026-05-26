/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  FileText, 
  Send, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Search, 
  ShieldCheck, 
  Download, 
  Eye, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw,
  Printer,
  ChevronDown,
  CheckCircle
} from 'lucide-react';
import { Boleta } from '../types';

interface PayrollViewProps {
  boletas: Boleta[];
  onAddBoleta: (boleta: Boleta) => void;
  onUpdateBoletaStatus: (id: string, state: 'Validada' | 'Pendiente' | 'Rechazada') => void;
  searchText: string;
}

export default function PayrollView({ 
  boletas, 
  onAddBoleta, 
  onUpdateBoletaStatus,
  searchText 
}: PayrollViewProps) {
  const [activeTab, setActiveTab] = useState<'liquidaciones' | 'boletas'>('boletas');
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isValidating, setIsValidating] = useState(false);
  const [isBulkGenerating, setIsBulkGenerating] = useState(false);
  const [showDetailBoleta, setShowDetailBoleta] = useState<Boleta | null>(null);

  // Filter query combined with global top bar search search text
  const combinedFilter = (filterQuery || searchText).toLowerCase();
  
  const filteredBoletas = boletas.filter(b => 
    combinedFilter === '' ||
    b.id.toLowerCase().includes(combinedFilter) ||
    b.prestador.toLowerCase().includes(combinedFilter) ||
    b.rut.toLowerCase().includes(combinedFilter)
  );

  // Derived KPI card indices
  const totalBoletas = filteredBoletas.length;
  const validadasCount = filteredBoletas.filter(b => b.estadoSII === 'Validada').length;
  const pendientesCount = filteredBoletas.filter(b => b.estadoSII === 'Pendiente').length;
  const rechazadasCount = filteredBoletas.filter(b => b.estadoSII === 'Rechazada').length;
  const totalIncidencias = pendientesCount + rechazadasCount;

  // Toggle singular item selection
  const toggleSelect = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Toggle selection for all filtered items
  const toggleSelectAll = () => {
    if (selectedItems.length === filteredBoletas.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredBoletas.map(b => b.id));
    }
  };

  // SII Batch Validation simulator
  const runSIIBatchValidation = () => {
    setIsValidating(true);
    setTimeout(() => {
      // Turn all pending selected (or all pending) boletas into validated
      boletas.forEach(b => {
        if (b.estadoSII === 'Pendiente') {
          onUpdateBoletaStatus(b.id, 'Validada');
        }
      });
      setIsValidating(false);
      setSelectedItems([]);
      alert("Integracion SII: Se han validado correctamente todas las Boletas de Honorarios pendientes!");
    }, 1800);
  };

  // Batch slip generator simulation
  const runBulkReceiptGenerator = () => {
    setIsBulkGenerating(true);
    setTimeout(() => {
      setIsBulkGenerating(false);
      alert("Proceso de Nómina Masiva (RF08) finalizado: Se han generado 48 liquidaciones de sueldo XML/PDF firmadas.");
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="font-headline font-semibold text-3xl text-on-surface mb-2">Remuneraciones y SII</h1>
          <p className="text-xs font-sans text-on-surface-variant font-medium">
            Gestión de nóminas, liquidaciones integradas y firma automatizada ante el Servicio de Impuestos Internos de Chile (SII).
          </p>
        </div>

        <div className="flex gap-3 font-mono text-[11px] font-bold">
          <button 
            onClick={runBulkReceiptGenerator}
            disabled={isBulkGenerating}
            className="flex items-center gap-2 bg-surface-container border border-outline-variant/30 text-on-surface px-4 py-2.5 rounded-xl hover:bg-surface-container-highest transition-colors cursor-pointer shadow-md disabled:opacity-40"
          >
            {isBulkGenerating ? (
              <RefreshCw size={13} className="animate-spin text-primary" />
            ) : (
              <FileText size={13} className="text-on-surface-variant" />
            )}
            Generar Liq. Masiva (RF08)
          </button>
          
          <button 
            onClick={runSIIBatchValidation}
            disabled={isValidating}
            className="flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-2.5 rounded-xl hover:bg-primary/20 transition-colors shadow-md cursor-pointer disabled:opacity-40"
          >
            {isValidating ? (
              <RefreshCw size={13} className="animate-spin text-secondary" />
            ) : (
              <Send size={13} className="text-primary" />
            )}
            Validar ante SII
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mb-6 flex gap-6 border-b border-outline-variant/20 select-none">
        <button 
          onClick={() => setActiveTab('liquidaciones')}
          className={`pb-3 text-sm font-semibold transition-all relative ${
            activeTab === 'liquidaciones' 
              ? 'text-primary border-b-2 border-primary font-bold' 
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Liquidaciones de Sueldo
        </button>
        <button 
          onClick={() => setActiveTab('boletas')}
          className={`pb-3 text-sm font-semibold transition-all relative ${
            activeTab === 'boletas' 
              ? 'text-primary border-b-2 border-primary font-bold' 
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Boletas de Honorarios
          {activeTab === 'boletas' && (
            <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-primary blur-[1.5px] scale-x-105" />
          )}
        </button>
      </div>

      {activeTab === 'liquidaciones' ? (
        /* LIQUIDACIONES DE SUELDO TAB VIEW */
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-8 text-center shadow-md">
          <Printer size={48} className="mx-auto text-primary opacity-45 mb-4" />
          <h3 className="font-headline font-semibold text-lg text-on-surface">Módulo Liquidaciones de Sueldo Activo</h3>
          <p className="text-xs text-on-surface-variant max-w-sm mx-auto mt-2">
            Emisión masiva de nóminas y timbrado digital. Utilice los accesos superiores para computar o vaya a la sección Boletas de Honorarios para el control del SII.
          </p>
        </div>
      ) : (
        /* BOLETAS DE HONORARIOS TAB VIEW */
        <>
          {/* KPI Cards Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* KPI 1 - Total Boletas */}
            <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-5 shadow-sm relative overflow-hidden group hover:border-primary/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Total Boletas Mes</span>
                  <FileText size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-4xl text-on-surface">{totalBoletas}</h3>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] font-mono font-bold">
                    <span className="text-secondary flex items-center">↑ +12%</span>
                    <span className="text-on-surface-variant/60 font-sans font-medium">vs mes anterior</span>
                  </div>
                </div>
              </div>
            </div>

            {/* KPI 2 - Validated SII */}
            <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-5 shadow-sm relative overflow-hidden group hover:border-secondary/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Validadas SII</span>
                  <div className="bg-secondary/15 px-2 py-0.5 rounded border border-secondary/35 text-secondary flex items-center gap-1">
                    <CheckCircle2 size={11} className="text-secondary" />
                    <span className="text-[9px] font-mono font-extrabold uppercase tracking-wide">SII OK</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-4xl text-on-surface">{validadasCount}</h3>
                  {/* Progress bar representing metrics ratio */}
                  <div className="w-full bg-surface-container-highest h-1.5 rounded-full mt-4 overflow-hidden border border-outline-variant/30">
                    <div 
                      className="bg-secondary h-full rounded-full transition-all duration-300" 
                      style={{ width: `${totalBoletas > 0 ? (validadasCount / totalBoletas) * 100 : 90}%` }} 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* KPI 3 - Pendientes / Rechazadas */}
            <div className="bg-surface-container border border-error/30 rounded-xl p-5 shadow-sm relative overflow-hidden group hover:border-error/45 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-error/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-on-surface-variant/80 uppercase">Pendientes / Rechazadas</span>
                  <AlertTriangle size={18} className="text-error" />
                </div>
                
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-headline font-bold text-4xl text-error">{totalIncidencias}</h3>
                    <span className="text-[10px] text-on-surface-variant/85 font-semibold font-sans mt-1 block">Total incidencias activas</span>
                  </div>
                  
                  {/* Custom Flex Sparkline from screenshot specifications */}
                  <div className="flex items-end gap-1.5 h-8 pr-1 select-none pointer-events-none">
                    <div className="w-2 bg-error/30 h-2 rounded-t-sm" />
                    <div className="w-2 bg-error/50 h-5 rounded-t-sm" />
                    <div className="w-2 bg-error/30 h-3 rounded-t-sm" />
                    <div className="w-2 bg-error h-8 rounded-t-sm shadow-[0_0_8px_rgba(255,180,171,0.4)] animate-pulse" />
                    <div className="w-2 bg-error/70 h-4.5 rounded-t-sm" />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Data Table block */}
          <div className="bg-[#1e293b] rounded-2xl border border-[#334155] overflow-hidden shadow-lg">
            
            {/* Toolbar block */}
            <div className="p-4 border-b border-[#334155] flex flex-col sm:flex-row justify-between items-center bg-surface-container gap-4">
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <div className="bg-surface-container-highest border border-outline-variant/30 rounded-xl px-3 py-1.5 flex items-center gap-2 w-full sm:w-60 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                  <Search size={15} className="text-on-surface-variant/70" />
                  <input 
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    className="bg-transparent border-none outline-none text-xs font-sans text-on-surface placeholder:text-on-surface-variant/40 w-full focus:ring-0 p-0 h-5"
                    placeholder="Filtrar por RUT o Nombre..."
                  />
                </div>
                
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-low rounded-xl border border-outline-variant/30 shadow-sm select-none">
                  <ShieldCheck size={14} className="text-primary" />
                  <span className="text-[10px] font-mono font-bold text-on-surface-variant/80 uppercase">AES-256</span>
                </div>
              </div>

              {/* Action buttons on selection */}
              <div className="flex gap-2.5">
                {selectedItems.length > 0 && (
                  <button 
                    onClick={() => {
                      selectedItems.forEach(id => onUpdateBoletaStatus(id, 'Validada'));
                      setSelectedItems([]);
                    }}
                    className="text-xs bg-secondary/15 border border-secondary/35 text-secondary px-3 py-1.5 rounded-lg font-bold font-mono uppercase tracking-wide transition-all"
                  >
                    Aprobar Seleccionadas ({selectedItems.length})
                  </button>
                )}
                <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all">
                  <Download size={16} />
                </button>
                <button className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>

            {/* Table Area */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-highest/80 font-mono text-[10px] font-bold text-on-surface-variant border-b border-[#334155] uppercase select-none">
                    <th className="py-4.5 px-5 w-12 text-center">
                      <input 
                        type="checkbox"
                        checked={selectedItems.length === filteredBoletas.length && filteredBoletas.length > 0}
                        onChange={toggleSelectAll}
                        className="rounded border-[#334155] bg-surface text-primary focus:ring-primary/45 w-4 h-4 cursor-pointer"
                      />
                    </th>
                    <th className="py-4.5 px-4">Nº Boleta</th>
                    <th className="py-4.5 px-5">Prestador</th>
                    <th className="py-4.5 px-4">Fecha Emisión</th>
                    <th className="py-4.5 px-4 text-right">Monto Bruto</th>
                    <th className="py-4.5 px-5">Estado SII</th>
                    <th className="py-4.5 px-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#334155]/60 text-xs font-medium">
                  {filteredBoletas.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-on-surface-variant/55">
                        No se encontraron registros de Boletas de Honorarios disponibles.
                      </td>
                    </tr>
                  ) : (
                    filteredBoletas.map((b) => {
                      const isSelected = selectedItems.includes(b.id);
                      return (
                        <tr 
                          key={b.id} 
                          className={`hover:bg-surface-container-highest/30 transition-colors group ${
                            isSelected ? 'bg-primary/5' : ''
                          }`}
                        >
                          <td className="py-4.5 px-5 text-center">
                            <input 
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelect(b.id)}
                              className="rounded border-[#334155] bg-surface text-primary focus:ring-primary/45 w-4 h-4 cursor-pointer"
                            />
                          </td>
                          <td className="py-4.5 px-4 font-mono font-bold text-primary text-[11px]">{b.id}</td>
                          <td className="py-4.5 px-5">
                            <div className="flex flex-col gap-0.5">
                              <span className="font-semibold text-on-surface text-[13px]">{b.prestador}</span>
                              <span className="text-[10px] font-mono text-on-surface-variant/70 tracking-wide">{b.rut}</span>
                            </div>
                          </td>
                          <td className="py-4.5 px-4 text-on-surface-variant">{b.fechaEmision}</td>
                          <td className="py-4.5 px-4 text-right font-mono font-bold text-on-surface text-[12px]">${b.montoBruto.toLocaleString('es-CL')}</td>
                          <td className="py-4.5 px-5">
                            {b.estadoSII === 'Validada' ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/10 border border-secondary/20 text-secondary font-mono font-bold text-[10px] uppercase tracking-wider shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                                Validada SII
                              </span>
                            ) : b.estadoSII === 'Pendiente' ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant/60 text-on-surface-variant font-mono font-medium text-[10px] uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-none bg-on-surface-variant" />
                                Pendiente
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-error/15 border border-error/25 text-error font-mono font-bold text-[10px] uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-error" />
                                Rechazada
                              </span>
                            )}
                          </td>
                          <td className="py-4.5 px-4 text-center">
                            <div className="flex items-center justify-center">
                              <button 
                                onClick={() => setShowDetailBoleta(b)}
                                className="text-on-surface-variant/60 hover:text-primary p-1.5 rounded hover:bg-surface-container transition-all cursor-pointer"
                                title="Ver comprobante"
                              >
                                <Eye size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 border-t border-[#334155] bg-surface-container flex items-center justify-between text-on-surface-variant/80 font-mono text-[11px] font-semibold select-none">
              <span>Mostrando 1-{filteredBoletas.length} de {filteredBoletas.length} registros</span>
              <div className="flex gap-1">
                <button disabled className="p-1.5 rounded-lg hover:bg-surface-container-highest disabled:opacity-30 disabled:cursor-not-allowed">
                  <ChevronLeft size={16} />
                </button>
                <button disabled className="p-1.5 rounded-lg hover:bg-surface-container-highest disabled:opacity-30 disabled:cursor-not-allowed">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        </>
      )}

      {/* Honorarium Slip detailed view modal */}
      {showDetailBoleta && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-250">
          <div className="bg-surface-container border border-outline-variant/50 max-w-sm w-full rounded-2xl overflow-hidden shadow-2xl animate-in scale-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center select-none">
              <h3 className="font-headline font-bold text-on-surface flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary animate-pulse" />
                Detalle Boleta de Honorarios
              </h3>
              <button 
                onClick={() => setShowDetailBoleta(null)}
                className="text-on-surface-variant hover:text-on-surface border border-outline-variant/30 p-1.5 rounded-lg hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <div className="p-6 space-y-6 text-sans">
              <div className="text-center">
                <span className="text-[10px] font-mono font-bold uppercase text-on-surface-variant/60 block">NUMERO DE COMPROBANTE</span>
                <span className="text-xl font-bold font-mono text-primary mt-1 block">{showDetailBoleta.id}</span>
              </div>

              <div className="p-4 bg-surface-container-lowest border border-outline-variant/15 rounded-xl space-y-4">
                <div>
                  <span className="text-[9px] font-mono font-bold text-on-surface-variant/60 uppercase block">PRESTADOR</span>
                  <p className="text-xs font-bold text-on-surface mt-0.5">{showDetailBoleta.prestador}</p>
                  <p className="text-[10px] font-mono text-on-surface-variant mt-0.5">{showDetailBoleta.rut}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-outline-variant/10">
                  <div>
                    <span className="text-[9px] font-mono font-bold text-on-surface-variant/60 uppercase block font-sans">EMISIÓN</span>
                    <p className="text-xs font-semibold text-on-surface mt-0.5">{showDetailBoleta.fechaEmision}</p>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-on-surface-variant/60 uppercase block">SISTEMA</span>
                    <p className="text-xs font-semibold text-on-surface mt-0.5">Boletas Electrónicas</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-outline-variant/10">
                  <span className="text-[9px] font-mono font-bold text-on-surface-variant/60 uppercase block">MONTO BRUTO EXTRAÍDO</span>
                  <p className="text-lg font-bold font-mono text-secondary mt-0.5">${showDetailBoleta.montoBruto.toLocaleString('es-CL')}</p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="text-[10px] font-mono font-bold text-on-surface-variant/60 uppercase block text-center">ESTADO AUTORIZADO SII</span>
                <div className="flex justify-center gap-2">
                  <button 
                    onClick={() => {
                      onUpdateBoletaStatus(showDetailBoleta.id, 'Validada');
                      setShowDetailBoleta({ ...showDetailBoleta, estadoSII: 'Validada' });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold font-mono uppercase tracking-wider transition-all select-none ${
                      showDetailBoleta.estadoSII === 'Validada'
                        ? 'bg-secondary/15 border-secondary/40 text-secondary font-extrabold shadow-sm shadow-secondary/10'
                        : 'border-outline-variant/20 hover:border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Aprobada
                  </button>
                  <button 
                    onClick={() => {
                      onUpdateBoletaStatus(showDetailBoleta.id, 'Pendiente');
                      setShowDetailBoleta({ ...showDetailBoleta, estadoSII: 'Pendiente' });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold font-mono uppercase tracking-wider transition-all select-none ${
                      showDetailBoleta.estadoSII === 'Pendiente'
                        ? 'bg-outline-variant/30 border-outline-variant text-on-surface-variant font-bold'
                        : 'border-outline-variant/20 hover:border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Pendiente
                  </button>
                  <button 
                    onClick={() => {
                      onUpdateBoletaStatus(showDetailBoleta.id, 'Rechazada');
                      setShowDetailBoleta({ ...showDetailBoleta, estadoSII: 'Rechazada' });
                    }}
                    className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold font-mono uppercase tracking-wider transition-all select-none ${
                      showDetailBoleta.estadoSII === 'Rechazada'
                        ? 'bg-error/15 border-error/40 text-error font-extrabold'
                        : 'border-outline-variant/20 hover:border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Rechazada
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
