import { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { DateRangeFilter } from './DateRangeFilter';
import { ChartOptionsFilter } from './ChartOptionsFilter';
import type { ChartType, GroupBy, Dimension, Metric } from '../../types/api';

interface FiltersPanelProps {
  chartType: ChartType;
  startDate: string;
  endDate: string;
  groupBy?: GroupBy;
  dimension?: Dimension;
  metric: Metric;
  limit?: number;
  order: 'asc' | 'desc';
  canApplyFilters: boolean;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onGroupByChange: (groupBy: GroupBy | undefined) => void;
  onDimensionChange: (dimension: Dimension | undefined) => void;
  onMetricChange: (metric: Metric) => void;
  onLimitChange: (limit: number | undefined) => void;
  onOrderChange: (order: 'asc' | 'desc') => void;
  onApplyFilters: () => void;
  onResetFilters: () => void;
}

export function FiltersPanel({
  chartType,
  startDate,
  endDate,
  groupBy,
  dimension,
  metric,
  limit,
  order,
  canApplyFilters,
  onStartDateChange,
  onEndDateChange,
  onGroupByChange,
  onDimensionChange,
  onMetricChange,
  onLimitChange,
  onOrderChange,
  onApplyFilters,
  onResetFilters,
}: FiltersPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-500" />
            <h2 className="text-lg font-semibold text-gray-900">Filtros</h2>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label={isExpanded ? 'Recolher filtros' : 'Expandir filtros'}
          >
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-gray-500" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-500" />
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Filtro de Data */}
          <DateRangeFilter
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={onStartDateChange}
            onEndDateChange={onEndDateChange}
          />

          {/* Opções do Gráfico */}
          <ChartOptionsFilter
            chartType={chartType}
            groupBy={groupBy}
            dimension={dimension}
            metric={metric}
            limit={limit}
            order={order}
            onGroupByChange={onGroupByChange}
            onDimensionChange={onDimensionChange}
            onMetricChange={onMetricChange}
            onLimitChange={onLimitChange}
            onOrderChange={onOrderChange}
          />

          {/* Validações */}
          {chartType === 'line' || chartType === 'area' ? (
            !groupBy && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-700">
                  ⚠️ Para gráficos de linha/área, selecione um agrupamento temporal
                </p>
              </div>
            )
          ) : (
            !dimension && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-700">
                  ⚠️ Para gráficos de pizza/barras, selecione uma dimensão
                </p>
              </div>
            )
          )}

          {/* Ações */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={onApplyFilters}
              disabled={!canApplyFilters}
              className={`flex-1 px-4 py-2 rounded-lg transition-colors font-medium ${
                canApplyFilters
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Aplicar Filtros
            </button>
            <button
              onClick={onResetFilters}
              className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors font-medium"
            >
              Limpar Filtros
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
