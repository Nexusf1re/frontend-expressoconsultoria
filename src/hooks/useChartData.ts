import { useQuery } from '@tanstack/react-query';
import type { ChartQuery, ChartType } from '../types/api';
import { apiService } from '../services/api';

export function useChartData(type: ChartType, query: ChartQuery, enabled: boolean = true) {
  return useQuery({
    queryKey: ['chart', type, query],
    queryFn: async () => {
      console.log('🚀 useChartData: Iniciando requisição', { type, query, enabled });
      try {
        const result = await apiService.getChartData(type, query);
        console.log('✅ useChartData: Dados recebidos', result);
        return result;
      } catch (error) {
        console.error('❌ useChartData: Erro na requisição', error);
        throw error;
      }
    },
    enabled: Boolean(enabled), // ✅ Garantir que seja boolean
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 2,
    onSuccess: (data) => {
      console.log('🎉 useChartData: Sucesso!', data);
    },
    onError: (error) => {
      console.error('💥 useChartData: Erro!', error);
    },
  });
}

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => apiService.getHealth(),
    refetchInterval: 30000, // 30 segundos
  });
}
