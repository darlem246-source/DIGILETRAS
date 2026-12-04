import React from 'react';
import { Headphones, Lightbulb, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { StackedBooksIllustration } from '../illustrations/BrandAssets';

interface FooterTipsRowProps {
  onOpenHelp: () => void;
}

// Fila inferior: "Consejo del día" y tarjeta "¿Necesitas ayuda?"
export const FooterTipsRow: React.FC<FooterTipsRowProps> = ({ onOpenHelp }) => {
  const { accessibility, speak } = useApp();

  const tipText = accessibility.simpleLanguage
    ? 'Leer te da nuevas ideas y escribir te ayuda a contar lo que piensas.'
    : '“Leer te abre la mente, y escribir te da voz.”';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Consejo del día */}
      <section
        aria-labelledby="consejo-dia-titulo"
        className="hc-surface-soft lg:col-span-8 flex items-center justify-between gap-4 rounded-3xl border border-blue-100 bg-gradient-to-r from-[#E6F1FF] via-[#EFF6FF] to-[#E4F0FF] px-5 py-4 shadow-card"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-500 shadow-xs">
            <Lightbulb className="h-7 w-7 fill-amber-300" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2
                id="consejo-dia-titulo"
                className="font-display text-base sm:text-lg font-extrabold text-[#12316B]"
              >
                Consejo del día:
              </h2>
              {accessibility.enabled && accessibility.audioEnabled && (
                <button
                  type="button"
                  onClick={() => speak(`Consejo del día: ${tipText}`)}
                  aria-label="Escuchar consejo del día"
                  className="rounded-full bg-white/80 p-1.5 text-[#1E4FA3] hover:bg-white shadow-xs"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="mt-0.5 text-sm sm:text-base font-bold text-[#1E3A8A] hc-text-muted">
              {tipText}
            </p>
          </div>
        </div>

        <StackedBooksIllustration className="hidden sm:block h-16 w-24 shrink-0" />
      </section>

      {/* Tarjeta ¿Necesitas ayuda? */}
      <section
        aria-labelledby="ayuda-titulo"
        className="hc-sidebar lg:col-span-4 rounded-3xl bg-gradient-to-br from-[#163D85] to-[#0E2859] p-5 text-white shadow-card flex items-center justify-between gap-4"
      >
        <div>
          <h2 id="ayuda-titulo" className="font-display text-lg font-extrabold">
            ¿Necesitas ayuda?
          </h2>
          <p className="mt-1 text-xs sm:text-sm font-medium text-blue-100 leading-snug">
            {accessibility.simpleLanguage
              ? 'Habla con tu profe o pide ayuda aquí.'
              : 'Consulta con tu docente o escríbenos en soporte.'}
          </p>
          <button
            type="button"
            onClick={onOpenHelp}
            className="mt-3 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-white/25 transition"
          >
            Abrir soporte
          </button>
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-blue-200">
          <Headphones className="h-8 w-8" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
};
