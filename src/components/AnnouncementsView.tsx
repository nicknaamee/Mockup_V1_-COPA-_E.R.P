/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Megaphone, Calendar, Tag, ShieldCheck, Plus, ArrowLeft } from 'lucide-react';
import { Announcement } from '../types';

interface AnnouncementsViewProps {
  announcements: Announcement[];
  onAddAnnouncement: (item: Announcement) => void;
}

export default function AnnouncementsView({ announcements, onAddAnnouncement }: AnnouncementsViewProps) {
  const [selectedItem, setSelectedItem] = useState<Announcement | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  
  // Create New Announcement Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('RRHH');
  const [content, setContent] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;

    const newItem: Announcement = {
      id: `notice-${Math.floor(Math.random() * 9000) + 1000}`,
      title,
      category,
      date: 'Hoy',
      content
    };

    onAddAnnouncement(newItem);
    setIsAdding(false);
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Title section */}
      <div>
        <h1 className="font-headline font-semibold text-3xl text-on-surface tracking-tight">Anuncios de la Compañía</h1>
        <p className="text-xs font-sans text-on-surface-variant font-medium mt-1">
          Canal de comunicación oficial y publicación de políticas para los empleados registrados.
        </p>
      </div>

      {isAdding ? (
        /* Create New Announcement Form card */
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 shadow-md max-w-xl">
          <h2 className="font-headline font-semibold text-lg text-on-surface mb-4">Nueva Publicación Oficial</h2>
          <form onSubmit={handleCreate} className="space-y-4 text-xs font-sans">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant/80">Título del Anuncio</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none"
                placeholder="Ej. Cambio de Directrices operacionales"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant/80">Categoría Departamento</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none cursor-pointer"
              >
                <option>RRHH</option>
                <option>Sistemas</option>
                <option>Finanzas</option>
                <option>Gerencia</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant/80">Contenido detallado</label>
              <textarea
                required
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none leading-relaxed"
                placeholder="Escriba los pormenores de la comunicación..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-outline-variant/15">
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                className="border border-outline-variant/30 text-on-surface px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer hover:bg-surface-container-highest transition-all"
              >
                Anular
              </button>
              <button
                type="submit"
                className="bg-primary text-on-primary font-bold px-4 py-2 rounded-xl text-xs shadow-md cursor-pointer hover:bg-primary-fixed-dim transition-all"
              >
                Publicar Anuncio
              </button>
            </div>
          </form>
        </div>
      ) : selectedItem ? (
        /* Detailed View card */
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-6 shadow-md max-w-2xl space-y-6">
          <button 
            onClick={() => setSelectedItem(null)}
            className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            Volver a Anuncios
          </button>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-2.5 items-center">
              <span className="bg-primary/10 border border-primary/20 text-primary font-mono text-[9px] font-extrabold uppercase py-0.5 px-2.5 rounded-full">
                {selectedItem.category}
              </span>
              <span className="text-[10px] font-mono text-on-surface-variant/65 flex items-center gap-1">
                <Calendar size={12} />
                {selectedItem.date}
              </span>
            </div>

            <h2 className="font-headline font-bold text-2xl text-on-surface tracking-tight leading-tight">
              {selectedItem.title}
            </h2>
          </div>

          <p className="text-sm text-on-surface-variant/90 leading-relaxed font-sans whitespace-pre-line border-t border-outline-variant/15 pt-5">
            {selectedItem.content}
          </p>

          <div className="flex items-center gap-2 text-[11px] font-mono bg-surface-container-lowest/50 border border-outline-variant/15 p-3 rounded-xl max-w-md select-none">
            <ShieldCheck size={14} className="text-secondary shrink-0" />
            <span className="text-on-surface-variant/75 text-[10px]">Documento de comunicación oficial cifrado y auditado temporalmente.</span>
          </div>
        </div>
      ) : (
        /* Grid-feed list of notices */
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-surface-container-low border border-outline-variant/20 p-4 rounded-xl">
            <span className="text-xs font-semibold text-on-surface-variant">{announcements.length} anuncios oficiales activos</span>
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-1.5 bg-primary text-on-primary px-3.5 py-1.5 rounded-xl text-xs font-bold font-sans tracking-wide shadow-md cursor-pointer select-none"
            >
              <Plus size={14} />
              Crear Anuncio
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {announcements.map((item) => (
              <div 
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className="bg-surface-container border border-outline-variant/25 rounded-2xl p-5 hover:border-primary/45 transition-all duration-300 shadow-md cursor-pointer flex flex-col justify-between group min-h-[160px]"
              >
                <div>
                  <div className="flex gap-2 items-center mb-3 text-[9px] font-mono font-bold select-none">
                    <span className="bg-primary/10 border border-primary/20 text-primary py-0.5 px-2 rounded-full uppercase">
                      {item.category}
                    </span>
                    <span className="text-on-surface-variant/60 flex items-center gap-1">
                      <Calendar size={11} />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-headline font-semibold text-base text-on-surface group-hover:text-primary transition-colors leading-snug">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs text-on-surface-variant/75 mt-2 line-clamp-2 leading-relaxed">
                    {item.content}
                  </p>
                </div>

                <span className="text-xs text-primary font-bold inline-block hover:underline mt-4">
                  Visualizar detalle →
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
