/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  FileDown, 
  UploadCloud, 
  FileText, 
  Search, 
  Badge, 
  Calendar, 
  ChevronDown, 
  CheckCircle, 
  ShieldCheck, 
  Eye, 
  Trash2, 
  Cpu, 
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
  SlidersHorizontal,
  MoreVertical,
  Check,
  TrendingUp
} from 'lucide-react';
import { Document, ActivityLog } from '../types';

interface RepositoryViewProps {
  documents: Document[];
  onUploadFile: (files: FileList) => void;
  onUpdateDocument: (doc: Document) => void;
  onDeleteDocument: (id: string) => void;
  searchText: string;
}

export default function RepositoryView({ 
  documents, 
  onUploadFile, 
  onUpdateDocument, 
  onDeleteDocument,
  searchText
}: RepositoryViewProps) {
  // Advanced Filter state
  const [filterRut, setFilterRut] = useState('');
  const [filterDateRange, setFilterDateRange] = useState('');
  const [filterDocType, setFilterDocType] = useState('Todos');
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(true);
  
  // Detail Modal view
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editDocData, setEditDocData] = useState<Document | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Files currently processing
  const processingFiles = documents.filter(d => !d.processed);

  // Filter logic
  const filteredDocs = documents.filter(doc => {
    // Topbar search filter
    const searchLower = searchText.toLowerCase();
    const matchesSearch = 
      searchText === '' ||
      doc.id.toLowerCase().includes(searchLower) ||
      doc.name.toLowerCase().includes(searchLower) ||
      doc.rut.toLowerCase().includes(searchLower);

    // Advanced column filters
    const matchesRut = 
      filterRut === '' || 
      doc.rut.toLowerCase().includes(filterRut.toLowerCase());

    const matchesType = 
      filterDocType === 'Todos' || 
      (filterDocType === 'Contratos' && doc.name.toLowerCase().includes('contrato')) ||
      (filterDocType === 'Liquidaciones' && doc.name.toLowerCase().includes('liquidacion')) ||
      (filterDocType === 'Facturas' && doc.name.toLowerCase().includes('factura'));

    // Simplified date lookups
    const matchesDate = 
      filterDateRange === '' || 
      doc.date.toLowerCase().includes(filterDateRange.toLowerCase());

    return matchesSearch && matchesRut && matchesType && matchesDate;
  });

  // Pagination config
  const itemsPerPage = 4;
  const totalPages = Math.ceil(filteredDocs.length / itemsPerPage) || 1;
  const paginatedDocs = filteredDocs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadFile(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUploadFile(e.target.files);
    }
  };

  const startEdit = (doc: Document) => {
    setEditMode(true);
    setEditDocData({ ...doc });
  };

  const saveEdit = () => {
    if (editDocData) {
      onUpdateDocument(editDocData);
      setSelectedDoc(editDocData);
      setEditMode(false);
    }
  };

  // CSV Exporter simulator
  const exportIndexCSV = () => {
    const headers = 'ID,Nombre del Archivo,RUT Extraido,Fecha,Estado,Monto,Tamaño\n';
    const rows = documents.map(d => 
      `"${d.id}","${d.name}","${d.rut}","${d.date}","${d.status}","${d.amount}","${d.size}"`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Copa_Digital_Index_RF08.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* View Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-4">
        <div>
          <h1 className="font-headline font-semibold text-3xl text-on-surface tracking-tight">Repositorio Digital Inteligente</h1>
          <p className="text-xs font-sans text-on-surface-variant font-medium mt-1">
            Módulo de gestión documental automatizada con análisis OCR inteligente (Requisitos de Sistema: RF08).
          </p>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={exportIndexCSV}
            className="flex items-center gap-2 border border-outline-variant/30 text-on-surface bg-surface-container hover:bg-surface-container-highest px-4 py-2 rounded-xl text-xs font-semibold select-none shadow-sm transition-colors cursor-pointer"
          >
            <FileDown size={14} className="text-on-surface-variant" />
            Exportar Índice
          </button>
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-primary text-on-primary hover:bg-opacity-90 px-4 py-2 rounded-xl text-xs font-bold font-sans tracking-wide transition-all select-none shadow-md cursor-pointer"
          >
            <UploadCloud size={14} />
            Carga Masiva
          </button>
        </div>
      </div>

      {/* Bento Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column: Upload Hub */}
        <div className="xl:col-span-1 space-y-6">
          
          {/* Drag & Drop Upload Zone */}
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`cursor-pointer rounded-2xl py-12 px-6 border-2 border-dashed flex flex-col items-center justify-center text-center transition-all duration-300 min-h-[260px] ${
              isDragOver 
                ? 'border-primary bg-primary/5 shadow-[0_0_20px_rgba(173,198,255,0.15)] scale-[1.01]' 
                : 'border-outline-variant/30 bg-surface-container-low hover:border-primary/50 hover:bg-surface-container/50'
            }`}
          >
            <input 
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              multiple
              accept=".pdf,.png,.jpg,.jpeg"
              className="hidden"
            />
            
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 border ${
              isDragOver 
                ? 'bg-primary/20 text-primary border-primary/20' 
                : 'bg-primary/10 text-primary border-primary/15'
            }`}>
              <UploadCloud size={24} className={isDragOver ? 'animate-bounce' : ''} />
            </div>

            <h3 className="font-headline font-semibold text-lg text-on-surface">Subir Documentos</h3>
            <p className="text-xs text-on-surface-variant/80 font-sans max-w-[200px] mt-1.5 leading-relaxed">
              Arrastra tus comprobantes, contratos o liquidaciones PDF o imágenes
            </p>
            
            <button className="bg-surface border border-outline-variant/30 text-on-surface transition-all px-4 py-2 rounded-xl text-xs font-semibold mt-5 hover:border-primary hover:text-primary">
              Examinar Archivos
            </button>
            <p className="text-[10px] font-mono text-on-surface-variant/50 mt-4">Formatos soportados: PDF, JPG, PNG hasta 50MB</p>
          </div>

          {/* Progress Indicator (OCR Motor Status) */}
          <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu size={16} className={`text-secondary ${processingFiles.length > 0 ? 'animate-spin' : ''}`} />
                <h4 className="text-xs font-bold text-on-surface font-headline uppercase tracking-wider">Motor OCR Inteligente</h4>
              </div>
              <span className="font-mono text-[10px] font-bold text-secondary bg-secondary/15 px-2 py-0.5 rounded-full">
                {processingFiles.length === 0 ? 'Inactivo' : `${processingFiles.length} Archivo(s)`}
              </span>
            </div>

            {processingFiles.length === 0 ? (
              <p className="text-xs text-on-surface-variant/60">No hay documentos en proceso de análisis temporal.</p>
            ) : (
              <div className="space-y-4">
                {processingFiles.map(doc => (
                  <div key={doc.id} className="p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20">
                    <div className="flex justify-between items-center text-xs mb-1.5 font-medium text-on-surface">
                      <span className="truncate w-40 block">{doc.name}</span>
                      <span className="font-mono font-bold text-primary">{doc.progress}%</span>
                    </div>

                    {/* Outer bar */}
                    <div className="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${doc.progress}%` }} />
                    </div>

                    <p className="text-[10px] font-sans text-on-surface-variant/70 mt-1.5 flex items-center gap-1">
                      <RefreshCw size={10} className="animate-spin text-primary" />
                      Indexando datos, identificando RUT y validación SII...
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4 select-none">
            <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-4 shadow-sm relative overflow-hidden group hover:border-outline-variant transition-all">
              <span className="text-[10px] font-mono text-on-surface-variant/60 uppercase block">Doc. Mes</span>
              <p className="font-headline font-bold text-3xl text-on-surface mt-1">{documents.length}</p>
              <div className="flex items-center gap-1 text-secondary text-[11px] font-bold font-sans mt-2">
                <TrendingUp size={12} className="text-secondary" />
                +12% este mes
              </div>
            </div>

            <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-4 shadow-sm relative overflow-hidden group hover:border-outline-variant transition-all">
              <span className="text-[10px] font-mono text-on-surface-variant/60 uppercase block">Cifrados</span>
              <p className="font-headline font-bold text-3xl text-on-surface mt-1">100%</p>
              <div className="flex items-center gap-1.5 text-primary text-[11px] font-bold font-sans mt-2">
                <ShieldCheck size={12} className="text-primary" />
                AES-256 Activo
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Advanced Filtration & Recents list container */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Filtration Panel */}
          {isFilterOpen && (
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-4 flex flex-wrap gap-4 items-end shadow-sm animate-in slide-in-from-top duration-200">
              <div className="flex-1 min-w-[150px]">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/75 mb-1.5">Filtrar por RUT Extractor</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50"><Search size={14} /></span>
                  <input 
                    type="text"
                    value={filterRut}
                    onChange={(e) => { setFilterRut(e.target.value); setCurrentPage(1); }}
                    className="w-full bg-surface-container border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50"
                    placeholder="Ej. 15.234.567-8"
                  />
                </div>
              </div>

              <div className="flex-grow min-w-[150px]">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/75 mb-1.5">Rango de Fecha</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50"><Calendar size={14} /></span>
                  <input 
                    type="text"
                    value={filterDateRange}
                    onChange={(e) => { setFilterDateRange(e.target.value); setCurrentPage(1); }}
                    className="w-full bg-surface-container border border-outline-variant/30 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary/50"
                    placeholder="Ej. Mar 2026"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-[130px]">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/75 mb-1.5">Tipo Documento</label>
                <select 
                  value={filterDocType}
                  onChange={(e) => { setFilterDocType(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-medium text-on-surface focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
                >
                  <option>Todos</option>
                  <option>Contratos</option>
                  <option>Liquidaciones</option>
                  <option>Facturas</option>
                </select>
              </div>

              <button 
                onClick={() => {
                  setFilterRut('');
                  setFilterDateRange('');
                  setFilterDocType('Todos');
                  setCurrentPage(1);
                }}
                className="bg-surface-container-highest border border-outline-variant/30 text-on-surface px-4 py-2 rounded-xl text-xs font-semibold hover:bg-surface-bright shadow-sm transition-all h-[36px]"
              >
                Limpiar
              </button>
            </div>
          )}

          {/* Table Container */}
          <div className="bg-surface-container border border-outline-variant/30 rounded-2xl overflow-hidden shadow-md flex-1 flex flex-col justify-between min-h-[430px]">
            <div>
              <div className="px-6 py-4.5 border-b border-outline-variant/25 bg-surface-container-highest/40 flex justify-between items-center">
                <h3 className="font-headline font-semibold text-lg text-on-surface">Documentos Procesados</h3>
                <span className="text-[11px] font-mono font-semibold text-on-surface-variant/80"> {filteredDocs.length} resultados filtrados</span>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant/20 bg-surface/30 text-[10px] font-mono font-bold uppercase tracking-wider text-on-surface-variant/80 select-none">
                      <th className="py-3 px-6">ID</th>
                      <th className="py-3 px-6">Nombre del Archivo</th>
                      <th className="py-3 px-6">RUT Extraído</th>
                      <th className="py-3 px-6">Fecha Doc.</th>
                      <th className="py-3 px-6">Estado</th>
                      <th className="py-3 px-6 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/15 text-xs text-on-surface-variant">
                    {paginatedDocs.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-on-surface-variant/60 font-sans">
                          No se encontraron documentos procesados que coincidan con los filtros de búsqueda.
                        </td>
                      </tr>
                    ) : (
                      paginatedDocs.map((doc) => (
                        <tr key={doc.id} className="hover:bg-surface-container-highest/30 transition-colors group">
                          <td className="py-4 px-6 font-mono text-[10px] text-on-surface-variant/70 font-semibold">{doc.id}</td>
                          <td className="py-4 px-6 font-semibold text-on-surface">
                            <div className="flex items-center gap-2.5">
                              <FileText size={16} className={doc.fileType === 'pdf' ? 'text-error' : 'text-primary'} />
                              <span className="truncate max-w-[150px] inline-block font-medium" title={doc.name}>{doc.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 font-mono tracking-wide">{doc.processed ? doc.rut : 'ANALIZANDO_OCR...'}</td>
                          <td className="py-4 px-6">{doc.processed ? doc.date : '-'}</td>
                          <td className="py-4 px-6">
                            {!doc.processed ? (
                              <div className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-bold font-mono animate-pulse">
                                OCR INDEXANDO ({doc.progress}%)
                              </div>
                            ) : doc.status === 'SII_VALIDATED' ? (
                              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary-container/10 border border-secondary-container/30 text-secondary text-[11px] font-extrabold font-mono uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                SII VALIDADO
                              </div>
                            ) : doc.status === 'AES_256' ? (
                              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#004e5c]/30 border border-[#004e5c]/50 text-secondary text-[11px] font-extrabold font-mono uppercase">
                                <ShieldCheck size={12} className="text-secondary" />
                                Protegido AES-256
                              </div>
                            ) : doc.status === 'PENDING' ? (
                              <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-outline-variant/30 border border-outline-variant text-[10px] font-semibold text-on-surface-variant">
                                PENDIENTE
                              </div>
                            ) : (
                              <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-error/10 border border-error/20 text-error text-[10px] font-semibold font-mono">
                                RECHAZADO SII
                              </div>
                            )}
                          </td>
                          <td className="py-4 px-6 text-right">
                            <div className="flex justify-end gap-1.5">
                              <button 
                                onClick={() => {
                                  setSelectedDoc(doc);
                                  setEditMode(false);
                                }}
                                disabled={!doc.processed}
                                className="p-1.5 rounded-lg border border-outline-variant/10 text-on-surface-variant hover:text-primary hover:bg-primary/10 hover:border-primary/20 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Ver detalles extraídos por OCR"
                              >
                                <Eye size={14} />
                              </button>
                              <button 
                                onClick={() => onDeleteDocument(doc.id)}
                                className="p-1.5 rounded-lg border border-outline-variant/10 text-on-surface-variant hover:text-error hover:bg-error/10 hover:border-error/20 transition-all cursor-pointer"
                                title="Eliminar registro"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="px-6 py-4.5 border-t border-outline-variant/20 bg-surface-container-highest/20 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
              <span className="text-on-surface-variant/80 font-medium">
                Mostrando {filteredDocs.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1} a {Math.min(currentPage * itemsPerPage, filteredDocs.length)} de {filteredDocs.length} resultados
              </span>

              <div className="flex gap-1">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={14} />
                </button>
                
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                      currentPage === i + 1 
                        ? 'bg-primary/20 border border-primary/40 text-primary' 
                        : 'text-on-surface-variant hover:bg-surface-container-highest hover:text-on-surface'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:text-on-surface disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* OCR Inspector Dialog Card */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-surface-container border border-outline-variant/50 max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl animate-in scale-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant/30 bg-surface-container-low flex justify-between items-center select-none">
              <h3 className="font-headline font-bold text-on-surface flex items-center gap-2">
                <Cpu size={16} className="text-primary" />
                OCR Extractor Metadata (RF08)
              </h3>
              <button 
                onClick={() => setSelectedDoc(null)}
                className="text-on-surface-variant hover:text-on-surface border border-outline-variant/30 p-1.5 rounded-lg hover:bg-surface-container-highest transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 bg-primary/5 p-3 rounded-xl border border-primary/10">
                <FileText size={20} className="text-primary shrink-0" />
                <div className="overflow-hidden">
                  <h4 className="text-xs font-bold text-on-surface-variant">Nombre de Archivo</h4>
                  <p className="text-sm font-semibold text-on-surface truncate">{selectedDoc.name}</p>
                </div>
              </div>

              {!editMode ? (
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 bg-surface-container-lowest/80 border border-outline-variant/15 rounded-xl">
                    <span className="text-[10px] font-mono tracking-wider font-bold text-on-surface-variant/60 block uppercase">RUT Extraído</span>
                    <span className="text-sm font-bold text-on-surface font-mono tracking-wide mt-1 block">{selectedDoc.rut}</span>
                  </div>

                  <div className="p-3.5 bg-surface-container-lowest/80 border border-outline-variant/15 rounded-xl">
                    <span className="text-[10px] font-mono tracking-wider font-bold text-on-surface-variant/60 block uppercase">Fecha Recibo</span>
                    <span className="text-sm font-semibold text-on-surface mt-1 block">{selectedDoc.date}</span>
                  </div>

                  <div className="p-3.5 bg-surface-container-lowest/80 border border-outline-variant/15 rounded-xl">
                    <span className="text-[10px] font-mono tracking-wider font-bold text-on-surface-variant/60 block uppercase">Tamaño Archivo</span>
                    <span className="text-sm font-semibold text-on-surface mt-1 block">{selectedDoc.size}</span>
                  </div>

                  <div className="p-3.5 bg-surface-container-lowest/80 border border-outline-variant/15 rounded-xl">
                    <span className="text-[10px] font-mono tracking-wider font-bold text-on-surface-variant/60 block uppercase">Monto Total</span>
                    <span className="text-sm font-bold font-mono text-secondary mt-1 block">
                      ${selectedDoc.amount.toLocaleString('es-CL')}
                    </span>
                  </div>

                  <div className="col-span-2 p-3.5 bg-surface-container-lowest/80 border border-outline-variant/15 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-wider font-bold text-on-surface-variant/60 block uppercase">Algoritmo de Firma</span>
                      <span className="text-xs text-on-surface font-sans font-medium mt-1 block">Criptografía Simétrica AES-256 GCM</span>
                    </div>
                    {selectedDoc.status === 'SII_VALIDATED' ? (
                      <span className="bg-secondary/15 text-secondary border border-secondary/20 font-mono text-[9px] font-bold py-1 px-2 rounded-md">
                        SII ONLINE VALIDADO
                      </span>
                    ) : (
                      <span className="bg-primary/10 border border-primary/20 text-primary font-mono text-[9px] font-bold py-1 px-2 rounded-md">
                        MÉTODO PROTEGIDO
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Modificar RUT de Prestador</label>
                    <input 
                      type="text"
                      className="w-full bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-mono text-on-surface focus:outline-none"
                      value={editDocData?.rut || ''}
                      onChange={(e) => setEditDocData(prev => prev ? { ...prev, rut: e.target.value } : null)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Fecha de Documento</label>
                      <input 
                        type="text"
                        className="w-full bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-semibold text-on-surface focus:outline-none"
                        value={editDocData?.date || ''}
                        onChange={(e) => setEditDocData(prev => prev ? { ...prev, date: e.target.value } : null)}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Monto Extraído ($)</label>
                      <input 
                        type="number"
                        className="w-full bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-mono font-bold text-on-surface focus:outline-none"
                        value={editDocData?.amount || 0}
                        onChange={(e) => setEditDocData(prev => prev ? { ...prev, amount: Number(e.target.value) } : null)}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4.5 border-t border-outline-variant/30 bg-surface-container-low flex justify-end gap-3">
              {!editMode ? (
                <>
                  <button 
                    onClick={() => startEdit(selectedDoc)}
                    className="border border-outline-variant/30 hover:border-primary text-on-surface bg-surface-container hover:text-primary hover:bg-primary/5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Modificar Datos
                  </button>
                  <button 
                    onClick={() => {
                      // Trigger SII validation simulator
                      onUpdateDocument({ ...selectedDoc, status: 'SII_VALIDATED' });
                      setSelectedDoc({ ...selectedDoc, status: 'SII_VALIDATED' });
                    }}
                    disabled={selectedDoc.status === 'SII_VALIDATED'}
                    className="flex items-center gap-1.5 bg-secondary text-on-secondary px-4 py-2 rounded-xl text-xs font-bold font-sans tracking-wide transition-all shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Check size={14} />
                    Validar ante SII
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setEditMode(false)}
                    className="border border-outline-variant/30 hover:bg-surface-container-highest text-on-surface transition-all px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button 
                    onClick={saveEdit}
                    className="bg-primary text-on-primary hover:bg-primary-fixed-dim transition-all px-4 py-2 rounded-xl text-xs font-bold tracking-wide shadow-md cursor-pointer"
                  >
                    Guardar Cambios
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
