export type ChartType = 'pie' | 'line' | 'bar' | 'area';
export type GroupBy = 'day' | 'week' | 'month';
export type Dimension = 'category' | 'region' | 'product' | 'channel';
export type Metric = 'sum(amount)' | 'avg(amount)' | 'count(*)';
export type Order = 'asc' | 'desc';

export interface ChartQuery {
  startDate: string;
  endDate: string;
  groupBy?: GroupBy;
  dimension?: Dimension;
  metric?: Metric;
  limit?: number;
  order?: Order;
  splitBy?: Dimension;
}

export interface PieDataPoint {
  label: string;
  value: number;
}

export interface SeriesDataPoint {
  label: string;
  data: number[];
}

export interface SeriesResponse {
  labels: string[];
  datasets: SeriesDataPoint[];
}

export interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown[];
  };
}

export interface HealthResponse {
  status: 'ok' | 'error';
  timestamp: string;
  uptime: number;
  database: 'connected' | 'disconnected';
}

export type ChartData = PieDataPoint[] | SeriesResponse;