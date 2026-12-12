import React from 'react';
import {
  LeadershipResult,
  MaasAttentionalResult,
  SelfRegulationResult,
} from '../../types/assessment';

function scoreToPercentWidth(score: number): number {
  // Full 1.00 to 5.00 axis so small differences are never visually distorted
  const clamped = Math.max(1, Math.min(5, score));
  return ((clamped - 1) / 4) * 100;
}

export const MaasFacetsChart: React.FC<{
  result: MaasAttentionalResult;
}> = ({ result }) => {
  const ticks = [1, 2, 3, 4, 5];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Focos de Consciência Atencional (Base Conceitual MAAS)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            15 itens autorais COMET distribuídos em 7 focos de atenção cotidiana · Escala integral 1,00 a 5,00
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            Maior presença
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-amber-600 dark:bg-amber-500" />
            Ponto de atenção
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-500" />
            Demais focos
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {result.facets.map((facet) => {
          const isStrongest = result.strongestFacetIds.includes(facet.id);
          const isAttention = result.attentionFacetIds.includes(facet.id) && !isStrongest;

          const barColor = isStrongest
            ? 'bg-emerald-600 dark:bg-emerald-500'
            : isAttention
            ? 'bg-amber-600 dark:bg-amber-500'
            : 'bg-blue-600 dark:bg-blue-500';

          return (
            <div key={facet.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {facet.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    · {isStrongest ? 'Maior presença' : isAttention ? 'Maior atenção' : facet.band.shortLabel}
                  </span>
                </div>
                <span className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {facet.mean.toFixed(2).replace('.', ',')}
                  <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                    ({facet.visualScale.toFixed(1).replace('.', ',')} visual)
                  </span>
                </span>
              </div>

              <div className="relative h-5 w-full rounded bg-slate-100 dark:bg-slate-800/80">
                {ticks.slice(1, 4).map((t) => (
                  <div
                    key={t}
                    style={{ left: `${scoreToPercentWidth(t)}%` }}
                    className="absolute top-0 bottom-0 w-px bg-slate-200/80 dark:bg-slate-700/70"
                    aria-hidden="true"
                  />
                ))}
                <div
                  style={{ left: `${scoreToPercentWidth(3.25)}%` }}
                  title="Critério operacional consistente: 3,25"
                  className="absolute top-0 bottom-0 w-px border-l border-dashed border-emerald-600/70 dark:border-emerald-400/70"
                />
                <div
                  style={{ width: `${Math.max(2, scoreToPercentWidth(facet.mean))}%` }}
                  className={`relative z-10 h-full rounded transition-all duration-300 ${barColor}`}
                />
              </div>
            </div>
          );
        })}

        <div className="flex justify-between pt-1 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          {ticks.map((t) => (
            <span key={t}>{t},00</span>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        A linha tracejada indica o critério operacional provisório de consistência atencional (3,25 / 5,00). Todos os focos compartilham escala integral de 1,00 a 5,00.
      </p>
    </div>
  );
};

export const SelfRegulationIndicatorsChart: React.FC<{
  result: SelfRegulationResult;
}> = ({ result }) => {
  const { indicators, strongestIndicatorIds, attentionIndicatorIds } = result;
  const ticks = [1, 2, 3, 4, 5];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Comparativo dos Cinco Indicadores de Autorregulação
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            4 itens por indicador (20 itens no total) · Média aritmética em escala integral de 1,00 a 5,00
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            Principal força
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-amber-600 dark:bg-amber-500" />
            Ponto de atenção
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-500" />
            Demais indicadores
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {indicators.map((ind) => {
          const isStrongest = strongestIndicatorIds.includes(ind.id);
          const isAttention = attentionIndicatorIds.includes(ind.id) && !isStrongest;

          const barColor = isStrongest
            ? 'bg-emerald-600 dark:bg-emerald-500'
            : isAttention
            ? 'bg-amber-600 dark:bg-amber-500'
            : 'bg-blue-600 dark:bg-blue-500';

          const statusNote = isStrongest
            ? 'Principal força'
            : isAttention
            ? 'Maior atenção'
            : ind.band.shortLabel;

          return (
            <div key={ind.id} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {ind.name}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    · {statusNote}
                  </span>
                </div>
                <span className="font-mono-tabular text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {ind.mean.toFixed(2).replace('.', ',')}
                  <span className="ml-1.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                    ({ind.visualScale.toFixed(1).replace('.', ',')} visual)
                  </span>
                </span>
              </div>

              <div className="relative h-5 w-full rounded bg-slate-100 dark:bg-slate-800/80">
                {ticks.slice(1, 4).map((t) => (
                  <div
                    key={t}
                    style={{ left: `${scoreToPercentWidth(t)}%` }}
                    className="absolute top-0 bottom-0 w-px bg-slate-200/80 dark:bg-slate-700/70"
                    aria-hidden="true"
                  />
                ))}
                <div
                  style={{ left: `${scoreToPercentWidth(3.25)}%` }}
                  title="Critério operacional consistente: 3,25"
                  className="absolute top-0 bottom-0 w-px border-l border-dashed border-emerald-600/70 dark:border-emerald-400/70"
                />
                <div
                  style={{ width: `${Math.max(2, scoreToPercentWidth(ind.mean))}%` }}
                  className={`relative z-10 h-full rounded transition-all duration-300 ${barColor}`}
                />
              </div>
            </div>
          );
        })}

        <div className="flex justify-between pt-1 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          {ticks.map((t) => (
            <span key={t}>{t},00</span>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        Todos os indicadores compartilham a mesma escala fixa de 1,00 a 5,00 para evitar exagero visual entre diferenças pequenas.
      </p>
    </div>
  );
};

export const LeadershipDimensionsCharts: React.FC<{
  result: LeadershipResult;
}> = ({ result }) => {
  const cx = 170;
  const cy = 170;
  const maxR = 110;
  const dims = result.dimensions;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const valueToRadius = (val: number) => {
    const clamped = Math.max(1, Math.min(5, val));
    return ((clamped - 1) / 4) * maxR;
  };

  const buildPolygon = (values: number[]) =>
    values
      .map((val, i) => {
        const r = valueToRadius(val);
        const x = cx + r * Math.cos(angles[i]);
        const y = cy + r * Math.sin(angles[i]);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');

  const compositePoints = buildPolygon(dims.map((d) => d.compositeMean));
  const situationalPoints = buildPolygon(dims.map((d) => d.situationalMean));
  const ticks = [1, 2, 3, 4, 5];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
        <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Perfil das Quatro Dimensões
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Escore composto vs. Julgamento Situacional (escala 1,00–5,00)
          </p>
        </div>

        <div className="mt-4 flex justify-center">
          <svg
            viewBox="0 0 340 340"
            className="w-full max-w-[320px]"
            role="img"
            aria-label="Gráfico radar das quatro dimensões de liderança"
          >
            {[2, 3, 4, 5].map((lvl) => {
              const r = valueToRadius(lvl);
              const pts = angles
                .map((a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`)
                .join(' ');
              return (
                <g key={lvl}>
                  <polygon
                    points={pts}
                    fill="none"
                    className="stroke-slate-200 dark:stroke-slate-700"
                    strokeWidth="1"
                  />
                  <text
                    x={cx + 4}
                    y={cy - r + 10}
                    className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
                  >
                    {lvl},0
                  </text>
                </g>
              );
            })}

            {angles.map((a, i) => (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={cx + maxR * Math.cos(a)}
                y2={cy + maxR * Math.sin(a)}
                className="stroke-slate-200 dark:stroke-slate-700"
                strokeWidth="1"
              />
            ))}

            <polygon
              points={situationalPoints}
              className="fill-amber-500/10 stroke-amber-600 dark:stroke-amber-400"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />

            <polygon
              points={compositePoints}
              className="fill-blue-600/15 stroke-blue-600 dark:fill-blue-400/20 dark:stroke-blue-400"
              strokeWidth="2.25"
            />

            {dims.map((d, i) => {
              const r = valueToRadius(d.compositeMean);
              const x = cx + r * Math.cos(angles[i]);
              const y = cy + r * Math.sin(angles[i]);
              return (
                <circle
                  key={d.id}
                  cx={x}
                  cy={y}
                  r="4"
                  className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-slate-900"
                  strokeWidth="1.5"
                />
              );
            })}

            <text
              x={cx}
              y={22}
              textAnchor="middle"
              className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold"
            >
              Gestão Cognitiva ({dims[0].compositeMean.toFixed(2).replace('.', ',')})
            </text>
            <text
              x={cx + maxR + 12}
              y={cy - 4}
              textAnchor="start"
              className="fill-slate-800 dark:fill-slate-200 text-[10px] font-semibold"
            >
              Decisória
            </text>
            <text
              x={cx + maxR + 12}
              y={cy + 10}
              textAnchor="start"
              className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
            >
              ({dims[1].compositeMean.toFixed(2).replace('.', ',')})
            </text>
            <text
              x={cx}
              y={324}
              textAnchor="middle"
              className="fill-slate-800 dark:fill-slate-200 text-[11px] font-semibold"
            >
              Autoria e Resp. ({dims[2].compositeMean.toFixed(2).replace('.', ',')})
            </text>
            <text
              x={cx - maxR - 12}
              y={cy - 4}
              textAnchor="end"
              className="fill-slate-800 dark:fill-slate-200 text-[10px] font-semibold"
            >
              Pessoas
            </text>
            <text
              x={cx - maxR - 12}
              y={cy + 10}
              textAnchor="end"
              className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
            >
              ({dims[3].compositeMean.toFixed(2).replace('.', ',')})
            </text>
          </svg>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-400" />
            Composto (75% Autoavaliação / 25% Situacional)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-0.5 w-3 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
            Critério Situacional
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
        <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Comparação entre Competências e Subíndices
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Separação transparente entre Autoavaliação Likert (A) e Julgamento Situacional (S)
          </p>
        </div>

        <div className="mt-5 space-y-5">
          {dims.map((dim) => {
            const isPredominant = dim.id === result.predominantDimensionId;
            const isPriority = dim.id === result.priorityDimensionId && !isPredominant;

            const barTone = isPredominant
              ? 'bg-emerald-600 dark:bg-emerald-500'
              : isPriority
              ? 'bg-amber-600 dark:bg-amber-500'
              : 'bg-blue-600 dark:bg-blue-500';

            const roleTag = isPredominant
              ? 'Predominante'
              : isPriority
              ? 'Prioridade de desenvolvimento'
              : dim.classification;

            return (
              <div key={dim.id} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {dim.name}
                    </span>
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      · {roleTag}
                    </span>
                  </div>
                  <div className="font-mono-tabular text-xs text-slate-600 dark:text-slate-400">
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {dim.compositeMean.toFixed(2).replace('.', ',')}
                    </span>
                    <span className="ml-2">
                      A: {dim.likertMean.toFixed(2).replace('.', ',')} · S:{' '}
                      {dim.situationalMean.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <div className="relative h-5 w-full rounded bg-slate-100 dark:bg-slate-800/80">
                  {ticks.slice(1, 4).map((t) => (
                    <div
                      key={t}
                      style={{ left: `${scoreToPercentWidth(t)}%` }}
                      className="absolute top-0 bottom-0 w-px bg-slate-200/80 dark:bg-slate-700/70"
                    />
                  ))}
                  <div
                    style={{ width: `${Math.max(2, scoreToPercentWidth(dim.compositeMean))}%` }}
                    className={`relative z-10 h-full rounded ${barTone}`}
                  />
                  <div
                    style={{ left: `${scoreToPercentWidth(dim.situationalMean)}%` }}
                    title={`Julgamento Situacional: ${dim.situationalMean.toFixed(2)}`}
                    className="absolute top-[-3px] bottom-[-3px] z-20 w-0.5 bg-slate-900 dark:bg-white"
                  />
                </div>
              </div>
            );
          })}

          <div className="flex justify-between pt-1 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
            {ticks.map((t) => (
              <span key={t}>{t},00</span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          O marcador vertical escuro/claro sobre cada barra posiciona o desempenho nos cenários de julgamento situacional (S), permitindo enxergar rapidamente se há alinhamento ou distância em relação à autoavaliação cotidiana (A).
        </p>
      </div>
    </div>
  );
};

export const LeadershipIndicatorsMatrix: React.FC<{
  result: LeadershipResult;
}> = ({ result }) => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Matriz dos 12 Indicadores Internos
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Detalhamento por indicador com escore composto (1,00–5,00), subíndices separados e classificação operacional
        </p>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-2.5 pr-4 font-medium">Dimensão / Indicador</th>
              <th className="py-2.5 px-3 text-right font-medium">Likert (A)</th>
              <th className="py-2.5 px-3 text-right font-medium">Situacional (S)</th>
              <th className="py-2.5 px-3 text-right font-medium">Composto</th>
              <th className="py-2.5 px-3 font-medium">Barra (1,0–5,0)</th>
              <th className="py-2.5 pl-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {result.dimensions.map((dim) =>
              dim.indicators.map((ind, idx) => {
                const statusColor =
                  ind.classification === 'Competência demonstrada'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : ind.classification === 'Necessita de maior evidência'
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-blue-700 dark:text-blue-400';

                return (
                  <tr
                    key={ind.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="py-2.5 pr-4">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {idx === 0 ? dim.name : ''}
                      </div>
                      <div className="font-medium text-slate-900 dark:text-slate-100">
                        {ind.name}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {ind.likertMean.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-700 dark:text-slate-300">
                      {ind.situationalMean.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-tabular font-semibold text-slate-900 dark:text-slate-100">
                      {ind.compositeMean.toFixed(2).replace('.', ',')}
                    </td>
                    <td className="py-2.5 px-3 w-36">
                      <div className="h-2.5 w-full rounded bg-slate-100 dark:bg-slate-800">
                        <div
                          style={{ width: `${Math.max(4, scoreToPercentWidth(ind.compositeMean))}%` }}
                          className="h-full rounded bg-blue-600 dark:bg-blue-500"
                        />
                      </div>
                    </td>
                    <td className={`py-2.5 pl-3 text-xs font-medium ${statusColor}`}>
                      {ind.classification}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
