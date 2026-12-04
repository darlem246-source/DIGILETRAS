import React from 'react';
import { LineChart as LineChartIcon, TrendingUp } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { DiagnosticHistoryPoint } from '../../types/digiletras';

interface CustomDotProps {
  cx?: number;
  cy?: number;
  index?: number;
  payload?: DiagnosticHistoryPoint;
  total: number;
}

// Punto personalizado para destacar el resultado del diagnóstico más reciente
const CustomProgressDot: React.FC<CustomDotProps> = ({
  cx,
  cy,
  index,
  payload,
  total,
}) => {
  if (cx === undefined || cy === undefined || payload === undefined) return null;
  const isLast = index === total - 1;

  return (
    <g>
      {isLast && (
        <g transform={`translate(${cx - 24}, ${cy - 34})`}>
          <rect width="48" height="24" rx="8" fill="#1E4FA3" />
          <text
            x="24"
            y="16"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="800"
          >
            {payload.score}%
          </text>
        </g>
      )}
      <circle
        cx={cx}
        cy={cy}
        r={isLast ? 7 : 5}
        fill={isLast ? '#FFFFFF' : '#2563EB'}
        stroke="#2563EB"
        strokeWidth={isLast ? 3.5 : 2}
      />
    </g>
  );
};

// Tarjeta "Tu Progreso": muestra únicamente diagnósticos reales realizados (sin semanas inventadas)
export const ProgressChartCard: React.FC = () => {
  const { student, accessibility } = useApp();
  const data = student.diagnosticHistory;
  const strokeColor = accessibility.highContrast ? '#FFD60A' : '#2563EB';

  return (
    <section
      aria-labelledby="tu-progreso-titulo"
      className="hc-surface h-full flex flex-col justify-between rounded-3xl border border-blue-100/80 bg-white p-5 sm:p-6 shadow-card"
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-50 text-[#7A3EE8]">
            <TrendingUp className="h-5 w-5" />
          </span>
          <h2
            id="tu-progreso-titulo"
            className="font-display text-lg sm:text-xl font-extrabold text-[#12316B] hc-text-primary"
          >
            Tu Progreso
          </h2>
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-extrabold text-[#1E4FA3]">
          {data.length === 0
            ? 'Sin intentos'
            : data.length === 1
              ? '1 diagnóstico'
              : `${data.length} diagnósticos`}
        </span>
      </div>

      {data.length === 0 ? (
        <div className="hc-surface-soft flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-blue-50/40 px-4 text-center">
          <LineChartIcon className="h-8 w-8 text-[#2563EB]/70 mb-2" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-bold text-[#12316B]">
            Aquí aparecerán tus puntajes reales
          </p>
          <p className="mt-1 text-xs font-medium text-slate-500 hc-text-muted">
            Completa el diagnóstico inicial para registrar tu primer punto.
          </p>
        </div>
      ) : (
        <div
          className="h-44 w-full"
          role="img"
          aria-label={`Gráfico de progreso con ${data.length} diagnóstico(s) realizado(s). Último puntaje general: ${data[data.length - 1].score}%.`}
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 40, right: 32, left: -12, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="attemptLabel"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: accessibility.highContrast ? '#FFFFFF' : '#1E3A8A',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              />
              <YAxis domain={[0, 100]} hide />
              <Tooltip
                formatter={(value: number) => [`${value}%`, 'Puntaje general']}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #DBEAFE',
                  fontWeight: 700,
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke={strokeColor}
                strokeWidth={3.5}
                dot={<CustomProgressDot total={data.length} />}
                activeDot={{ r: 7 }}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
};
