import type { ChartData, ChartQuery, ChartType, HealthResponse } from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    console.log('🌐 Fazendo requisição para:', url);
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    console.log('📡 Resposta recebida:', response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('❌ Erro na API:', errorData);
      throw new Error(
        errorData.error?.message || 
        `HTTP error! status: ${response.status}`
      );
    }

    return response.json();
  }

  async getChartData(type: ChartType, query: ChartQuery): Promise<ChartData> {
    const searchParams = new URLSearchParams();
    
    // Parâmetros obrigatórios - startDate e endDate são sempre obrigatórios
    searchParams.append('startDate', query.startDate);
    searchParams.append('endDate', query.endDate);
    
    // Parâmetros opcionais
    if (query.groupBy) searchParams.append('groupBy', query.groupBy);
    if (query.dimension) searchParams.append('dimension', query.dimension);
    if (query.metric) searchParams.append('metric', query.metric);
    if (query.limit) searchParams.append('limit', query.limit.toString());
    if (query.order) searchParams.append('order', query.order);
    if (query.splitBy) searchParams.append('splitBy', query.splitBy);

    return this.request<ChartData>(`/charts/${type}?${searchParams.toString()}`);
  }

  async getHealth(): Promise<HealthResponse> {
    return this.request<HealthResponse>('/health');
  }
}

export const apiService = new ApiService();
