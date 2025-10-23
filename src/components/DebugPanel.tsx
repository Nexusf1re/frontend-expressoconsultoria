import { useState } from 'react';
import { Bug, Eye, EyeOff } from 'lucide-react';

interface DebugPanelProps {
  data: any;
  isLoading: boolean;
  error: Error | null;
  query: any;
  canFetchData: boolean;
}

export function DebugPanel({ data, isLoading, error, query, canFetchData }: DebugPanelProps) {
  const [isVisible, setIsVisible] = useState(false);

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-50"
        title="Mostrar Debug"
      >
        <Bug className="h-5 w-5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-md z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900 flex items-center">
          <Bug className="h-4 w-4 mr-2" />
          Debug Panel
        </h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-gray-600"
        >
          <EyeOff className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3 text-xs">
        <div>
          <strong className="text-gray-700">Estado:</strong>
          <div className="mt-1 space-y-1">
            <div className={`px-2 py-1 rounded text-xs ${
              isLoading ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'
            }`}>
              {isLoading ? '🔄 Carregando...' : '⏸️ Parado'}
            </div>
            <div className={`px-2 py-1 rounded text-xs ${
              error ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
            }`}>
              {error ? `❌ Erro: ${error.message}` : '✅ Sem erros'}
            </div>
            <div className={`px-2 py-1 rounded text-xs ${
              data ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
            }`}>
              {data ? `📊 Dados: ${Array.isArray(data) ? data.length : 'Objeto'} itens` : '📭 Sem dados'}
            </div>
            <div className={`px-2 py-1 rounded text-xs ${
              canFetchData ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {canFetchData ? '✅ Pode buscar' : '❌ Não pode buscar'}
            </div>
          </div>
        </div>

        <div>
          <strong className="text-gray-700">Query:</strong>
          <pre className="mt-1 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-20">
            {JSON.stringify(query, null, 2)}
          </pre>
        </div>

        {data && (
          <div>
            <strong className="text-gray-700">Dados:</strong>
            <pre className="mt-1 p-2 bg-gray-100 rounded text-xs overflow-auto max-h-20">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}

        {error && (
          <div>
            <strong className="text-gray-700">Erro:</strong>
            <pre className="mt-1 p-2 bg-red-100 rounded text-xs overflow-auto max-h-20">
              {error.stack || error.message}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
