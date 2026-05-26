/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ViewType, Document, Shift, Boleta, Announcement, ActivityLog } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import RepositoryView from './components/RepositoryView';
import ShiftsView from './components/ShiftsView';
import PayrollView from './components/PayrollView';
import AnnouncementsView from './components/AnnouncementsView';
import ConfigView from './components/ConfigView';

// Default initial datasets to mock Copa ERP design specifications
const initialDocuments: Document[] = [
  {
    id: '#DOC-8942',
    name: 'Contrato_Trabajo_CR.pdf',
    fileType: 'pdf',
    rut: '15.234.567-8',
    date: '12 Mar 2024',
    amount: 850000,
    status: 'AES_256',
    size: '2.5 MB',
    processed: true,
    progress: 100
  },
  {
    id: '#DOC-8941',
    name: 'Licencia_Medica_002.jpg',
    fileType: 'jpg',
    rut: '09.876.543-2',
    date: '10 Mar 2024',
    amount: 320000,
    status: 'AES_256',
    size: '1.2 MB',
    processed: true,
    progress: 100
  },
  {
    id: '#DOC-8940',
    name: 'Factura_Servicios_Feb.pdf',
    fileType: 'pdf',
    rut: '76.543.210-K',
    date: '28 Feb 2024',
    amount: 120000,
    status: 'SII_VALIDATED',
    size: '1.8 MB',
    processed: true,
    progress: 100
  },
  {
    id: '#DOC-8939',
    name: 'Liquidacion_Febrero_CR.pdf',
    fileType: 'pdf',
    rut: '15.234.567-8',
    date: '25 Feb 2024',
    amount: 850000,
    status: 'AES_256',
    size: '2.1 MB',
    processed: true,
    progress: 100
  }
];

const initialShifts: Shift[] = [
  {
    id: '#SRV-1020',
    employeeName: 'Ana Silva',
    role: 'Mantenimiento',
    startTime: '09:00',
    endTime: '13:00',
    dayIndex: 0, // Monday
    category: 'Mantenimiento',
    status: 'SII_OK'
  },
  {
    id: '#SRV-1033',
    employeeName: 'Roberto J.',
    role: 'Soporte T1',
    startTime: '10:00',
    endTime: '15:00',
    dayIndex: 1, // Tuesday
    category: 'Soporte',
    status: 'SII_OK'
  },
  {
    id: '#SRV-1090',
    employeeName: 'Carlos Ruiz',
    role: 'Supervisor',
    startTime: '08:00',
    endTime: '16:00',
    dayIndex: 2, // Wednesday (Today)
    category: 'Supervisor',
    status: 'SII_OK'
  },
  {
    id: '#SRV-1115',
    employeeName: 'Ana Silva',
    role: 'Retén',
    startTime: '16:00',
    endTime: '19:00',
    dayIndex: 4, // Friday
    category: 'Retén',
    status: 'SII_OK'
  }
];

const initialBoletas: Boleta[] = [
  {
    id: '#45092',
    prestador: 'Ana María Silva Valdés',
    rut: '15.432.198-K',
    fechaEmision: '12 Oct 2023',
    montoBruto: 850000,
    estadoSII: 'Validada'
  },
  {
    id: '#45093',
    prestador: 'Consultora Tecnológica Sur SPA',
    rut: '76.543.210-5',
    fechaEmision: '14 Oct 2023',
    montoBruto: 1200000,
    estadoSII: 'Pendiente'
  },
  {
    id: '#45094',
    prestador: 'Roberto Gómez Paz',
    rut: '12.987.654-3',
    fechaEmision: '15 Oct 2023',
    montoBruto: 450000,
    estadoSII: 'Rechazada'
  },
  {
    id: '#45095',
    prestador: 'Diseño Gráfico Ltda.',
    rut: '77.123.456-9',
    fechaEmision: '16 Oct 2023',
    montoBruto: 320000,
    estadoSII: 'Validada'
  }
];

const initialAnnouncements: Announcement[] = [
  {
    id: 'notice-1',
    title: 'Actualización Política de Teletrabajo',
    category: 'RRHH',
    date: 'Hace 2 horas',
    content: 'Se informa a toda la planta administrativa la firma del anexo de actualización de teletrabajo. Las nuevas directrices flexibilizan las jornadas híbridas a dos días de presencialidad y tres remotos. Favor de coordinar con su supervisor inmediato para el registro oficial.'
  },
  {
    id: 'notice-2',
    title: 'Ventana de mantenimiento programada',
    category: 'Sistemas',
    date: 'Ayer',
    content: 'Este fin de semana se suspenderá temporalmente el acceso centralizado de Copa ERP por mantención correctiva en base de datos. Se proyecta un lapso de indisponibilidad de 45 minutos a contar del sábado a las 02:00 AM. Agradecemos su comprensión.'
  }
];

const initialLogs: ActivityLog[] = [
  {
    id: 'log-1',
    employeeName: 'Carlos Pérez',
    action: 'subió el recibo corporativo',
    fileName: 'liquidacion_mayo.pdf',
    timestamp: 'Hace 10 min'
  },
  {
    id: 'log-2',
    employeeName: 'Ana Silva',
    action: 'aprobó las horas de turno de J. Gómez',
    timestamp: 'Hace 45 min'
  },
  {
    id: 'log-3',
    employeeName: 'Sistema Automatizado',
    action: 'detectó falla de validación SII para Boleta',
    fileName: 'F-3492',
    timestamp: 'Hace 2 horas'
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState('Sucursal Principal');
  const [searchText, setSearchText] = useState('');

  // Main Persistent States loaded from local storage
  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('copa_documents');
    return saved ? JSON.parse(saved) : initialDocuments;
  });

  const [shifts, setShifts] = useState<Shift[]>(() => {
    const saved = localStorage.getItem('copa_shifts');
    return saved ? JSON.parse(saved) : initialShifts;
  });

  const [boletas, setBoletas] = useState<Boleta[]>(() => {
    const saved = localStorage.getItem('copa_boletas');
    return saved ? JSON.parse(saved) : initialBoletas;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('copa_announcements');
    return saved ? JSON.parse(saved) : initialAnnouncements;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('copa_activity_logs');
    return saved ? JSON.parse(saved) : initialLogs;
  });

  // Sync to localstorage
  useEffect(() => {
    localStorage.setItem('copa_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('copa_shifts', JSON.stringify(shifts));
  }, [shifts]);

  useEffect(() => {
    localStorage.setItem('copa_boletas', JSON.stringify(boletas));
  }, [boletas]);

  useEffect(() => {
    localStorage.setItem('copa_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('copa_activity_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  // Background active timer simulating OCR scans on non-processed files
  useEffect(() => {
    const interval = setInterval(() => {
      setDocuments((prevDocs) => {
        let docsChanged = false;
        
        const updatedDocs = prevDocs.map(doc => {
          if (!doc.processed) {
            docsChanged = true;
            const nextProgress = doc.progress + 15;
            
            if (nextProgress >= 100) {
              // Create a random mock RUT name for the extracted file
              const randomRutIndex = Math.floor(Math.random() * 4);
              const mockRuts = ['15.234.567-8', '09.876.543-2', '76.543.210-K', '12.987.654-3'];
              const mockRut = mockRuts[randomRutIndex];
              const mockSum = Math.floor(Math.random() * 900000) + 100000;

              // Post new activity log
              setActivityLogs(logs => [
                {
                  id: `log-${Date.now()}`,
                  employeeName: 'Carlos Ruiz',
                  action: `finalizó OCR técnico del archivo`,
                  fileName: doc.name,
                  timestamp: 'Hace unos instantes'
                },
                ...logs
              ]);

              return {
                ...doc,
                processed: true,
                progress: 100,
                rut: mockRut,
                date: 'Hoy',
                amount: mockSum,
                status: 'AES_256'
              };
            } else {
              return { ...doc, progress: nextProgress };
            }
          }
          return doc;
        });

        return docsChanged ? updatedDocs : prevDocs;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Upload actions trigger
  const handleUploadFile = (files: FileList) => {
    const newDocs: Document[] = [];
    const dateNowStr = 'Hoy';

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const checkType = file.name.split('.').pop()?.toLowerCase();
      const mappedType = checkType === 'pdf' ? 'pdf' : checkType === 'png' ? 'png' : 'jpg';
      const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

      newDocs.push({
        id: `#DOC-${Math.floor(Math.random() * 9000) + 1000}`,
        name: file.name,
        fileType: mappedType as any,
        rut: 'ANALIZANDO_OCR...',
        date: dateNowStr,
        amount: 0,
        status: 'PENDING',
        size: sizeStr,
        processed: false,
        progress: 0
      });

      // Post activity log showing download/upload start
      setActivityLogs(logs => [
        {
          id: `log-${Date.now() + i}`,
          employeeName: 'Carlos Ruiz',
          action: 'subió documento para indexado OCR: ' + file.name,
          timestamp: 'Ahora'
        },
        ...logs
      ]);
    }

    setDocuments(prev => [...prev, ...newDocs]);
    setCurrentView('digital_repository'); // Redirect to repository to inspect ocr loader!
  };

  const handleUpdateDocument = (updatedDoc: Document) => {
    setDocuments(prev => prev.map(d => d.id === updatedDoc.id ? updatedDoc : d));
  };

  const handleDeleteDocument = (id: string) => {
    if (confirm("¿Seguro que deseas eliminar permanentemente este documento del Repositorio?")) {
      setDocuments(prev => prev.filter(d => d.id !== id));
      setActivityLogs(prev => [
        {
          id: `log-${Date.now()}`,
          employeeName: 'Carlos Ruiz',
          action: `eliminó el registro ID: ${id} del sistema`,
          timestamp: 'Hace unos instantes'
        },
        ...prev
      ]);
    }
  };

  const handleAddShift = (newShift: Shift) => {
    setShifts(prev => [...prev, newShift]);
    setActivityLogs(logs => [
      {
        id: `log-${Date.now()}`,
        employeeName: 'Carlos Ruiz',
        action: `creó un nuevo turno semanal para ${newShift.employeeName}`,
        timestamp: 'Hace unos instantes'
      },
      ...logs
    ]);
  };

  const handleDeleteShift = (id: string) => {
    setShifts(prev => prev.filter(s => s.id !== id));
  };

  const handleAddBoleta = (newBoleta: Boleta) => {
    setBoletas(prev => [...prev, newBoleta]);
  };

  const handleUpdateBoletaStatus = (id: string, state: 'Validada' | 'Pendiente' | 'Rechazada') => {
    setBoletas(prev => prev.map(b => b.id === id ? { ...b, estadoSII: state } : b));
  };

  const handleAddAnnouncement = (item: Announcement) => {
    setAnnouncements(prev => [item, ...prev]);
    setActivityLogs(logs => [
      {
        id: `log-${Date.now()}`,
        employeeName: 'Carlos Ruiz',
        action: `publicó un anuncio oficial: "${item.title}"`,
        timestamp: 'Hace unos instantes'
      },
      ...logs
    ]);
  };

  const handleResetDatabase = () => {
    setDocuments(initialDocuments);
    setShifts(initialShifts);
    setBoletas(initialBoletas);
    setAnnouncements(initialAnnouncements);
    setActivityLogs(initialLogs);
  };

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
    // Auto clear global search when shifting panels
    setSearchText('');
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden text-on-surface">
      
      {/* Side Navigation Bar */}
      <Sidebar 
        currentView={currentView}
        onViewChange={handleViewChange}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Container Layout */}
      <div className="flex flex-col min-h-screen xl:pl-[280px]">
        
        {/* Header Ribbon top bar */}
        <Header 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          selectedBranch={selectedBranch}
          onBranchChange={setSelectedBranch}
          searchText={searchText}
          onSearchChange={setSearchText}
        />

        {/* Content canvas viewport */}
        <main className="flex-1 mt-topbar-height p-6 md:p-8 overflow-y-auto">
          {currentView === 'dashboard' && (
            <DashboardView 
              onViewChange={handleViewChange}
              documents={documents}
              activityLogs={activityLogs}
            />
          )}

          {currentView === 'digital_repository' && (
            <RepositoryView 
              documents={documents}
              onUploadFile={handleUploadFile}
              onUpdateDocument={handleUpdateDocument}
              onDeleteDocument={handleDeleteDocument}
              searchText={searchText}
            />
          )}

          {currentView === 'shifts_control' && (
            <ShiftsView 
              shifts={shifts}
              onAddShift={handleAddShift}
              onDeleteShift={handleDeleteShift}
              searchText={searchText}
            />
          )}

          {currentView === 'payroll_sii' && (
            <PayrollView 
              boletas={boletas}
              onAddBoleta={handleAddBoleta}
              onUpdateBoletaStatus={handleUpdateBoletaStatus}
              searchText={searchText}
            />
          )}

          {currentView === 'announcements' && (
            <AnnouncementsView 
              announcements={announcements}
              onAddAnnouncement={handleAddAnnouncement}
            />
          )}

          {currentView === 'config' && (
            <ConfigView 
              onResetDatabase={handleResetDatabase}
              documentCount={documents.length}
              shiftCount={shifts.length}
              boletaCount={boletas.length}
            />
          )}
        </main>
      </div>

    </div>
  );
}
