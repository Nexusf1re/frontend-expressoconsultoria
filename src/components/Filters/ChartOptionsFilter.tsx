import { Filter, BarChart3 } from 'lucide-react';
import type { ChartType, GroupBy, Dimension, Metric } from '../../types/api';

interface ChartOptionsFilterProps {
  chartType: ChartType;
  groupBy?: GroupBy;
  dimension?: Dimension;
  metric: Metric;
  limit?: number;
  order: 'asc' | 'desc';
  onGroupByChange: (groupBy: GroupBy | undefined) => void;
  onDimensionChange: (dimension: Dimension | undefined) => void;
  onMetricChange: (metric: Metric) => void;
  onLimitChange: (limit: number | undefined) => void;
  onOrderChange: (order: 'asc' | 'desc') => void;
}

const groupByOptions = [
  { value: 'day' as GroupBy, label: 'Por Dia' },
  { value: 'week' as GroupBy, label: 'Por Semana' },
  { value: 'month' as GroupBy, label: 'Por Mês' },
];

const dimensionOptions = [
  { value: 'category' as Dimension, label: 'Categoria' },
  { value: 'region' as Dimension, label: 'Região' },
  { value: 'product' as Dimension, label: 'Produto' },
  { value: 'channel' as Dimension, label: 'Canal' },
];

const metricOptions = [
  { value: 'sum(amount)' as Metric, label: 'Soma dos Valores' },
  { value: 'avg(amount)' as Metric, label: 'Média dos Valores' },
  { value: 'count(*)' as Metric, label: 'Contagem' },
];

export function ChartOptionsFilter({
  chartType,
  groupBy,
  dimension,
  metric,
  limit,
  order,
  onGroupByChange,
  onDimensionChange,
  onMetricChange,
  onLimitChange,
  onOrderChange,
}: ChartOptionsFilterProps) {
  const isTimeSeries = chartType === 'line' || chartType === 'area';
  const isCategorical = chartType === 'pie' || chartType === 'bar';

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Filter className="h-5 w-5 text-gray-500" />
        <h3 className="text-sm font-medium text-gray-900">Opções do Gráfico</h3>
      </div>

      {/* Agrupamento temporal (para line/area) */}
      {isTimeSeries && (
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Agrupamento Temporal *
          </label>
          <select
            value={groupBy || ''}
            onChange={(e) => onGroupByChange(e.target.value as GroupBy || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
            required
          >
            <option value="">Selecione o agrupamento</option>
            {groupByOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Dimensão (para pie/bar) */}
      {isCategorical && (
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Dimensão *
          </label>
          <select
            value={dimension || ''}
            onChange={(e) => onDimensionChange(e.target.value as Dimension || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
            required
          >
            <option value="">Selecione a dimensão</option>
            {dimensionOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Métrica */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Métrica
        </label>
        <select
          value={metric}
          onChange={(e) => onMetricChange(e.target.value as Metric)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
        >
          {metricOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Limite de resultados */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Limite de Resultados
        </label>
        <input
          type="number"
          min="1"
          max="100"
          value={limit || ''}
          onChange={(e) => onLimitChange(e.target.value ? parseInt(e.target.value) : undefined)}
          placeholder="Máximo 100"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
        />
      </div>

      {/* Ordenação */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Ordenação
        </label>
        <div className="flex space-x-2">
          <button
            onClick={() => onOrderChange('desc')}
            className={`flex-1 px-3 py-2 text-sm rounded-lg border transition-colors ${
              order === 'desc'
                ? 'bg-primary-50 text-primary-700 border-primary-200'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Maior para Menor
          </button>
          <button
            onClick={() => onOrderChange('asc')}
            className={`flex-1 px-3 py-2 text-sm rounded-lg border transition-colors ${
              order === 'asc'
                ? 'bg-primary-50 text-primary-700 border-primary-200'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
            }`}
          >
            Menor para Maior
          </button>
        </div>
      </div>
    </div>
  );
}
