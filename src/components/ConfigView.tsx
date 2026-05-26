/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  Settings, 
  User, 
  Lock, 
  Trash2, 
  ShieldCheck, 
  Cpu, 
  Database,
  RefreshCw,
  Sliders
} from 'lucide-react';

interface ConfigViewProps {
  onResetDatabase: () => void;
  documentCount: number;
  shiftCount: number;
  boletaCount: number;
}

export default function ConfigView({ 
  onResetDatabase, 
  documentCount,
  shiftCount,
  boletaCount 
}: ConfigViewProps) {
  const [profileName, setProfileName] = useState('Carlos Ruiz');
  const [profileRole, setProfileRole] = useState('Administrativo');
  const [retentionDays, setRetentionDays] = useState(30);
  const [ocrEngineSpeed, setOcrEngineSpeed] = useState('normal'); // 'normal' | 'fast'
  const [isCbcEnabled, setIsCbcEnabled] = useState(true);

  const handleReset = () => {
    if (confirm("¿Estás seguro de que deseas restaurar todos los registros de la base de datos a sus valores predeterminados de Copa ERP? Esto recargará los documentos y boletas.")) {
      onResetDatabase();
      alert("Base de datos restaurada con éxito a los valores del sistema de diseño (RF08 / SII).");
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-3xl">
      {/* Title block */}
      <div>
        <h1 className="font-headline font-semibold text-3xl text-on-surface tracking-tight">Configuración del Sistema</h1>
        <p className="text-xs font-sans text-on-surface-variant font-medium mt-1">
          Panel de diagnóstico técnico, perfil operativo, y parámetros criptográficos para Copa ERP.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-sans font-medium">
        
        {/* Profile configuration */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold font-headline text-on-surface flex items-center gap-2 pb-2.5 border-b border-outline-variant/15">
            <User size={15} className="text-primary" />
            Perfil de Operador
          </h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Nombre de Operador</label>
              <input 
                type="text"
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Rol Corporativo</label>
              <input 
                type="text"
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none"
                value={profileRole}
                onChange={(e) => setProfileRole(e.target.value)}
              />
            </div>

            <div className="p-3 bg-surface-container-lowest/50 rounded-xl border border-outline-variant/20 flex items-center gap-3 select-none">
              <div className="w-12 h-12 rounded-xl overflow-hidden border border-outline-variant shrink-0">
                <img 
                  alt="Carlos Ruiz picture avatar"
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                />
              </div>
              <div>
                <p className="font-semibold text-on-surface">Fotografía de Autenticación</p>
                <p className="text-[10px] text-on-surface-variant mt-0.5">Asociada a firma biométrica digital.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic database stats */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4">
          <h2 className="text-sm font-semibold font-headline text-on-surface flex items-center gap-2 pb-2.5 border-b border-outline-variant/15">
            <Database size={15} className="text-secondary" />
            Diagnóstico de Almacenamiento Local
          </h2>

          <div className="space-y-3.5 pt-1.5">
            <div className="flex justify-between items-center text-on-surface-variant font-sans text-xs">
              <span>Documentos en Repositorio</span>
              <span className="font-mono font-bold text-on-surface">{documentCount} registros</span>
            </div>

            <div className="flex justify-between items-center text-on-surface-variant font-sans text-xs">
              <span>Turnos Semanales Programados</span>
              <span className="font-mono font-bold text-on-surface">{shiftCount} registros</span>
            </div>

            <div className="flex justify-between items-center text-on-surface-variant font-sans text-xs">
              <span>Boletas Cargadas (SII)</span>
              <span className="font-mono font-bold text-on-surface">{boletaCount} registros</span>
            </div>

            <div className="h-[1px] bg-outline-variant/15 my-3" />

            <div className="space-y-2">
              <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Restablecer valores predeterminados</label>
              <button 
                onClick={handleReset}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-error/10 border border-error/25 text-error font-bold rounded-xl hover:bg-error/15 transition-all text-xs font-mono uppercase tracking-wide cursor-pointer select-none"
              >
                <Trash2 size={13} />
                Restaurar Base de Datos
              </button>
            </div>
          </div>
        </div>

        {/* Ciphers & Algorithms cryptographic parameters */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-5 shadow-sm space-y-4 md:col-span-2">
          <h2 className="text-sm font-semibold font-headline text-on-surface flex items-center gap-2 pb-2.5 border-b border-outline-variant/15">
            <Lock size={15} className="text-primary" />
            Parámetros de Seguridad y Motor de OCR (RF08 / GCM)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1.5">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Algoritmo de Encriptación de Índices</label>
                <select className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none" defaultValue="aes-256">
                  <option value="aes-256">AES-256 GCM (Cifrado Recomendado)</option>
                  <option value="chacha20">ChaCha20-Poly1305 (Gama Alta)</option>
                  <option value="rsa-4096">RSA-4096 (Asimétrico)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-3 bg-surface-container-low rounded-xl border border-outline-variant/20">
                <div>
                  <p className="font-semibold text-on-surface">Validación Hashing SHA-256</p>
                  <p className="text-[10px] text-on-surface-variant/80 mt-0.5">Monitoreo de tampering en firma digital.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={isCbcEnabled}
                  onChange={(e) => setIsCbcEnabled(e.target.checked)}
                  className="rounded border-outline-variant bg-surface text-primary focus:ring-primary/45 w-4 h-4 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Velocidad del Motor OCR</label>
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px] font-bold">
                  <button 
                    onClick={() => setOcrEngineSpeed('normal')}
                    className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                      ocrEngineSpeed === 'normal' 
                        ? 'border-primary bg-primary/10 text-primary font-extrabold' 
                        : 'border-outline-variant/20 hover:border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Estable (3 s)
                  </button>
                  <button 
                    onClick={() => setOcrEngineSpeed('fast')}
                    className={`py-2 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                      ocrEngineSpeed === 'fast' 
                        ? 'border-secondary bg-secondary/10 text-secondary' 
                        : 'border-outline-variant/20 hover:border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    Rápido (1 s)
                  </button>
                </div>
                <p className="text-[10px] text-on-surface-variant/65 leading-relaxed mt-1">Define el intervalo de simulación temporizada de extracción OCR ante cargas de archivos.</p>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase text-on-surface-variant">Retención de Documentos (Días)</label>
                <input 
                  type="number"
                  className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-on-surface focus:outline-none font-mono"
                  value={retentionDays}
                  onChange={(e) => setRetentionDays(Number(e.target.value))}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
