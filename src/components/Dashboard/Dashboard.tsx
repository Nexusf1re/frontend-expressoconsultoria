import { useState, useEffect } from 'react';
import type { ChartType, GroupBy, Dimension, Metric, ChartQuery } from '../../types/api';
import { useChartData } from '../../hooks/useChartData';
import { Layout } from '../Layout/Layout';
import { FiltersPanel } from '../Filters/FiltersPanel';
import { ChartContainer } from '../Chart/ChartContainer';
import { DebugPanel } from '../DebugPanel';
import { format, subDays } from 'date-fns';

export function Dashboard() {
  // Estado dos filtros
  const [chartType, setChartType] = useState<ChartType>('pie');
  const [startDate, setStartDate] = useState(
    format(subDays(new Date(), 30), 'yyyy-MM-dd')
  );
  const [endDate, setEndDate] = useState(
    format(new Date(), 'yyyy-MM-dd')
  );
  const [groupBy, setGroupBy] = useState<GroupBy | undefined>(undefined);
  const [dimension, setDimension] = useState<Dimension | undefined>('category');
  const [metric, setMetric] = useState<Metric>('sum(amount)');
  const [limit, setLimit] = useState<number | undefined>(10);
  const [order, setOrder] = useState<'asc' | 'desc'>('desc');

  // Estado para controlar quando fazer a requisição
  const [shouldFetch, setShouldFetch] = useState(false);

  // Validação de parâmetros obrigatórios
  const isDateRangeValid = startDate && endDate && startDate <= endDate;
  const isDateRangeTooLong = startDate && endDate && 
    (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24) > 365;
  
  const isTimeSeriesValid = (chartType === 'line' || chartType === 'area') && groupBy;
  const isCategoricalValid = (chartType === 'pie' || chartType === 'bar') && dimension;
  
  const canFetchData = isDateRangeValid && !isDateRangeTooLong && 
    (isTimeSeriesValid || isCategoricalValid);

  // Construir query baseada no tipo de gráfico
  const buildQuery = (): ChartQuery => {
    const baseQuery: ChartQuery = {
      startDate,
      endDate,
      metric,
      limit,
      order,
    };

    // Para gráficos de série temporal (line/area), precisamos de groupBy
    if (chartType === 'line' || chartType === 'area') {
      return {
        ...baseQuery,
        groupBy: groupBy || 'day',
      };
    }

    // Para gráficos categóricos (pie/bar), precisamos de dimension
    if (chartType === 'pie' || chartType === 'bar') {
      return {
        ...baseQuery,
        dimension: dimension || 'category',
      };
    }

    return baseQuery;
  };

  const query = buildQuery();
  const { data, isLoading, error, refetch } = useChartData(chartType, query, Boolean(shouldFetch && canFetchData));

  // Aplicar filtros
  const handleApplyFilters = () => {
    console.log('🔧 Dashboard: Aplicando filtros', {
      chartType,
      startDate,
      endDate,
      groupBy,
      dimension,
      metric,
      limit,
      order,
      canFetchData,
      isDateRangeValid,
      isDateRangeTooLong,
      isTimeSeriesValid,
      isCategoricalValid
    });
    
    if (canFetchData) {
      console.log('✅ Dashboard: Filtros válidos, iniciando requisição');
      setShouldFetch(true);
    } else {
      console.log('❌ Dashboard: Filtros inválidos, não pode fazer requisição');
    }
  };

  // Resetar filtros
  const handleResetFilters = () => {
    setStartDate(format(subDays(new Date(), 30), 'yyyy-MM-dd'));
    setEndDate(format(new Date(), 'yyyy-MM-dd'));
    setGroupBy(undefined);
    setDimension('category');
    setMetric('sum(amount)');
    setLimit(10);
    setOrder('desc');
    setShouldFetch(false);
  };

  // Mudança de tipo de gráfico
  const handleChartTypeChange = (type: ChartType) => {
    setChartType(type);
    
    // Resetar filtros específicos quando mudar o tipo
    if (type === 'line' || type === 'area') {
      setGroupBy('day');
      setDimension(undefined);
    } else {
      setGroupBy(undefined);
      setDimension('category');
    }
    
    setShouldFetch(true);
  };

  // Aplicar filtros automaticamente quando mudar o tipo de gráfico
  useEffect(() => {
    if (shouldFetch) {
      handleApplyFilters();
    }
  }, [chartType]);

  return (
    <Layout 
      selectedChartType={chartType}
      onChartTypeChange={handleChartTypeChange}
    >
      <div className="space-y-6">
        {/* Filtros */}
        <FiltersPanel
          chartType={chartType}
          startDate={startDate}
          endDate={endDate}
          groupBy={groupBy}
          dimension={dimension}
          metric={metric}
          limit={limit}
          order={order}
          canApplyFilters={canFetchData}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onGroupByChange={setGroupBy}
          onDimensionChange={setDimension}
          onMetricChange={setMetric}
          onLimitChange={setLimit}
          onOrderChange={setOrder}
          onApplyFilters={handleApplyFilters}
          onResetFilters={handleResetFilters}
        />

        {/* Gráfico */}
        <ChartContainer
          type={chartType}
          data={data}
          isLoading={isLoading}
          error={error}
          onRetry={() => refetch()}
        />

        {/* Informações adicionais */}
        {data && (
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-900">
                  Dados carregados com sucesso
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Período: {startDate} até {endDate}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">
                  Última atualização: {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Debug Panel */}
        <DebugPanel
          data={data}
          isLoading={isLoading}
          error={error}
          query={query}
          canFetchData={canFetchData}
        />
      </div>
    </Layout>
  );
}
