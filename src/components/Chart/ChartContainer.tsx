import { ChartComponent } from './ChartComponent';
import type { ChartType, ChartData } from '../../types/api';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ChartContainerProps {
  type: ChartType;
  data: ChartData | undefined;
  isLoading: boolean;
  error: Error | null;
  onRetry: () => void;
}

export function ChartContainer({ 
  type, 
  data, 
  isLoading, 
  error, 
  onRetry 
}: ChartContainerProps) {
  console.log('📊 ChartContainer: Estado atual', {
    type,
    hasData: !!data,
    isLoading,
    hasError: !!error,
    errorMessage: error?.message
  });

  if (error) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Erro ao carregar dados
              </h3>
              <p className="text-gray-500 mb-4">
                {error.message || 'Ocorreu um erro inesperado'}
              </p>
              <button
                onClick={onRetry}
                className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Tentar Novamente
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="p-6">
        <ChartComponent
          type={type}
          data={data}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
