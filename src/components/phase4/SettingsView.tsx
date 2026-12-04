import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AccessibilityCard } from '../dashboard/AccessibilityCard';

export const SettingsView: React.FC = () => {
  const { clearDiagnosticData } = useApp();
  const [confirming, setConfirming] = useState(false);
  const [cleared, setCleared] = useState(false);
  const btn = 'rounded-full border px-5 py-2.5 text-sm font-extrabold';

  return (
    <div className="max-w-2xl space-y-5">
      <h1 className="font-display text-2xl font-black text-[#12316B] hc-text-primary">Configuración</h1>
      <AccessibilityCard />
      <section className="hc-surface rounded-3xl border border-blue-100 bg-white p-5 shadow-card">
        <h2 className="font-display text-lg font-extrabold">Tus datos</h2>
        <p className="mt-1 text-sm font-semibold">
          El avance se guarda solo en este navegador. Borrarlo elimina diagnóstico, lecturas, escritos y puntos.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          {confirming ? (
            <>
              <button
                type="button"
                className={`${btn} border-rose-300 bg-rose-600 text-white`}
                onClick={() => {
                  clearDiagnosticData();
                  setConfirming(false);
                  setCleared(true);
                }}
              >
                Sí, borrar todo
              </button>
              <button type="button" className={`${btn} border-slate-300`} onClick={() => setConfirming(false)}>
                Cancelar
              </button>
            </>
          ) : (
            <button type="button" className={`${btn} border-rose-200 bg-rose-50 text-rose-700`} onClick={() => { setConfirming(true); setCleared(false); }}>
              Borrar mis datos
            </button>
          )}
        </div>
        <p role="status" className="mt-2 text-sm font-bold">{cleared && 'Datos borrados.'}</p>
      </section>
    </div>
  );
};
