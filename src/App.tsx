import React, { useEffect, useState } from 'react';
import { Info, X } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { HomeView } from './components/dashboard/HomeView';
import { DiagnosticQuiz } from './components/diagnostic/DiagnosticQuiz';
import { LearningPathView } from './components/diagnostic/LearningPathView';
import { ReadingView } from './components/reading/ReadingView';
import { WritingView } from './components/writing/WritingView';
import { MissionsView } from './components/phase4/MissionsView';
import { ProgressView } from './components/phase4/ProgressView';
import { TeacherView } from './components/phase4/TeacherView';
import { SettingsView } from './components/phase4/SettingsView';

const AppShell: React.FC = () => {
  const { activeSection, setActiveSection, announcement } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalInfo, setModalInfo] = useState<{
    title: string;
    description: string;
  } | null>(null);

  // Cada sección se abre desde arriba
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeSection]);

  return (
    <div className="min-h-screen flex bg-[#F3F7FD] text-[#13294B]">
      {/* Enlace accesible para navegación con teclado */}
      <a href="#contenido-principal" className="skip-link">
        Ir al contenido principal
      </a>

      {/* Región aria-live para lectores de pantalla */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectSection={setActiveSection}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenProfile={() => setActiveSection('perfil')}
          onOpenTeacher={() => setActiveSection('docente')}
        />

        <main
          id="contenido-principal"
          tabIndex={-1}
          className="flex-1 mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8"
        >
          {activeSection === 'inicio' && (
            <HomeView
              onStartDiagnostic={() => setActiveSection('diagnostico')}
              onOpenRoute={() => setActiveSection('perfil')}
              onOpenSection={setActiveSection}
              onOpenHelp={() =>
                setModalInfo({
                  title: 'Soporte DIGILETRAS — DIGISCHOOL',
                  description:
                    '¿Tienes dudas con tus lecturas o ejercicios? Conversa con tu docente de Lengua Española en el Politécnico Ciudad del Conocimiento o usa las opciones de Accesibilidad para escuchar los textos en voz alta.',
                })
              }
            />
          )}

          {activeSection === 'misiones' && <MissionsView onGo={setActiveSection} />}
          {activeSection === 'progreso' && (
            <ProgressView onOpenTeacher={() => setActiveSection('docente')} />
          )}
          {activeSection === 'docente' && <TeacherView />}
          {activeSection === 'configuracion' && <SettingsView />}

          {activeSection === 'lectura' && (
            <ReadingView onOpenWriting={() => setActiveSection('escritura')} />
          )}

          {activeSection === 'escritura' && (
            <WritingView onOpenReading={() => setActiveSection('lectura')} />
          )}

          {activeSection === 'diagnostico' && (
            <DiagnosticQuiz
              onFinish={() => setActiveSection('perfil')}
              onCancel={() => setActiveSection('inicio')}
            />
          )}

          {activeSection === 'perfil' && (
            <LearningPathView
              onStartOrRepeatQuiz={() => setActiveSection('diagnostico')}
              onBackHome={() => setActiveSection('inicio')}
            />
          )}
        </main>
      </div>

      {/* Ventana de ayuda */}
      {modalInfo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-ayuda-titulo"
        >
          <div className="hc-surface w-full max-w-md rounded-3xl border border-blue-100 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Info className="h-5 w-5" />
                </span>
                <h3
                  id="modal-ayuda-titulo"
                  className="font-display text-lg font-extrabold text-[#12316B]"
                >
                  {modalInfo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalInfo(null)}
                aria-label="Cerrar ventana"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm font-medium text-slate-600 hc-text-muted leading-relaxed">
              {modalInfo.description}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setModalInfo(null)}
                className="hc-btn-primary rounded-full bg-[#2563EB] px-5 py-2 text-sm font-extrabold text-white hover:bg-[#1E4FA3] transition"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
