import React from 'react';
import { Accessibility, Check, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TextSizeOption } from '../../types/digiletras';

// Tarjeta funcional de Accesibilidad: tamaño de texto, alto contraste, audio con velocidad y lenguaje sencillo
export const AccessibilityCard: React.FC = () => {
  const { accessibility, updateAccessibility, speak, announce } = useApp();

  const handleToggleMaster = () => {
    const next = !accessibility.enabled;
    updateAccessibility({ enabled: next });
    announce(
      next
        ? 'Modo de accesibilidad activado.'
        : 'Modo de accesibilidad desactivado.'
    );
  };

  const cycleTextSize = () => {
    const order: TextSizeOption[] = ['normal', 'grande', 'extra'];
    const next = order[(order.indexOf(accessibility.textSize) + 1) % order.length];
    updateAccessibility({ enabled: true, textSize: next });
    announce(`Tamaño de texto cambiado a ${next}.`);
  };

  const textSizeLabel =
    accessibility.textSize === 'normal'
      ? 'Normal'
      : accessibility.textSize === 'grande'
        ? 'Grande'
        : 'Muy grande';

  return (
    <section
      aria-labelledby="accesibilidad-titulo"
      className="hc-surface rounded-3xl border border-blue-100/80 bg-white p-5 shadow-card"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-[#2563EB]">
            <Accessibility className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2
            id="accesibilidad-titulo"
            className="font-display text-lg font-extrabold text-[#12316B] hc-text-primary"
          >
            Accesibilidad
          </h2>
        </div>

        {/* Interruptor general real */}
        <button
          type="button"
          role="switch"
          aria-checked={accessibility.enabled}
          aria-label="Activar o desactivar funciones de accesibilidad"
          onClick={handleToggleMaster}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            accessibility.enabled ? 'bg-[#22A447]' : 'bg-slate-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              accessibility.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Controles reales interactivos */}
      <div className="space-y-2">
        {/* 1. Texto más grande */}
        <button
          type="button"
          onClick={cycleTextSize}
          aria-label={`Cambiar tamaño de texto. Actual: ${textSizeLabel}`}
          className="flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-left hover:bg-blue-50/70 transition"
        >
          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#12316B]">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                accessibility.enabled && accessibility.textSize !== 'normal'
                  ? 'bg-[#22A447] text-white'
                  : 'bg-emerald-100 text-[#22A447]'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Texto más grande</span>
          </span>
          <span className="rounded-lg bg-blue-50 px-2 py-0.5 text-[11px] font-extrabold text-[#1E4FA3]">
            {textSizeLabel}
          </span>
        </button>

        {/* 2. Modo de alto contraste */}
        <button
          type="button"
          role="switch"
          aria-checked={accessibility.highContrast}
          onClick={() => {
            const next = !accessibility.highContrast;
            updateAccessibility({ enabled: true, highContrast: next });
            announce(
              next ? 'Alto contraste activado.' : 'Alto contraste desactivado.'
            );
          }}
          className="flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-left hover:bg-blue-50/70 transition"
        >
          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#12316B]">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                accessibility.enabled && accessibility.highContrast
                  ? 'bg-[#22A447] text-white'
                  : 'bg-emerald-100 text-[#22A447]'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Modo de alto contraste</span>
          </span>
          <span
            className={`rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
              accessibility.highContrast
                ? 'bg-amber-300 text-slate-950'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {accessibility.highContrast ? 'Activo' : 'Normal'}
          </span>
        </button>

        {/* 3. Audio de lectura + velocidad */}
        <div className="rounded-xl px-2 py-1.5 hover:bg-blue-50/70 transition">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={accessibility.audioEnabled}
              onClick={() => {
                const next = !accessibility.audioEnabled;
                updateAccessibility({ enabled: true, audioEnabled: next });
                announce(
                  next ? 'Audio de lectura activado.' : 'Audio de lectura desactivado.'
                );
              }}
              className="flex items-center gap-2 text-left text-xs sm:text-sm font-bold text-[#12316B]"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full ${
                  accessibility.enabled && accessibility.audioEnabled
                    ? 'bg-[#22A447] text-white'
                    : 'bg-emerald-100 text-[#22A447]'
                }`}
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>Audio de lectura</span>
            </button>

            <div className="flex items-center gap-1">
              {[0.75, 1, 1.25].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    updateAccessibility({ enabled: true, audioEnabled: true, speechRate: r });
                    speak(`Velocidad de lectura ajustada a ${r} equis.`);
                  }}
                  aria-label={`Velocidad de audio ${r}x`}
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold transition ${
                    accessibility.speechRate === r
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-blue-100'
                  }`}
                >
                  {r}x
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  speak('Hola Juan, tu audio de DIGILETRAS funciona correctamente.')
                }
                aria-label="Probar voz en español"
                title="Probar voz"
                className="ml-0.5 rounded-md bg-blue-50 p-1 text-[#2563EB] hover:bg-blue-100"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4. Lenguaje sencillo */}
        <button
          type="button"
          role="switch"
          aria-checked={accessibility.simpleLanguage}
          onClick={() => {
            const next = !accessibility.simpleLanguage;
            updateAccessibility({ enabled: true, simpleLanguage: next });
            announce(
              next
                ? 'Lenguaje sencillo activado.'
                : 'Lenguaje estándar activado.'
            );
          }}
          className="flex w-full items-center justify-between rounded-xl px-2 py-1.5 text-left hover:bg-blue-50/70 transition"
        >
          <span className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#12316B]">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                accessibility.enabled && accessibility.simpleLanguage
                  ? 'bg-[#22A447] text-white'
                  : 'bg-emerald-100 text-[#22A447]'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>Lenguaje sencillo</span>
          </span>
          <span
            className={`rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${
              accessibility.simpleLanguage
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {accessibility.simpleLanguage ? 'Activo' : 'Estándar'}
          </span>
        </button>
      </div>
    </section>
  );
};
