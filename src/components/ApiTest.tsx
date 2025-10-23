import { useState } from 'react';
import { Play, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { apiService } from '../services/api';

export function ApiTest() {
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    health: 'pending' | 'success' | 'error';
    charts: 'pending' | 'success' | 'error';
    error?: string;
  }>({
    health: 'pending',
    charts: 'pending',
  });

  const runTests = async () => {
    setIsTesting(true);
    setTestResult({ health: 'pending', charts: 'pending' });

    try {
      // Teste 1: Health endpoint
      console.log('🔍 Testando endpoint /health...');
      await apiService.getHealth();
      setTestResult(prev => ({ ...prev, health: 'success' }));
      console.log('✅ Health endpoint funcionando');
    } catch (error) {
      console.error('❌ Health endpoint falhou:', error);
      setTestResult(prev => ({ 
        ...prev, 
        health: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }));
    }

    try {
      // Teste 2: Charts endpoint
      console.log('🔍 Testando endpoint /charts/pie...');
      await apiService.getChartData('pie', {
        startDate: '2024-01-01',
        endDate: '2024-01-31',
        dimension: 'category'
      });
      setTestResult(prev => ({ ...prev, charts: 'success' }));
      console.log('✅ Charts endpoint funcionando');
    } catch (error) {
      console.error('❌ Charts endpoint falhou:', error);
      setTestResult(prev => ({ 
        ...prev, 
        charts: 'error',
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }));
    }

    setIsTesting(false);
  };

  const getStatusIcon = (status: 'pending' | 'success' | 'error') => {
    switch (status) {
      case 'pending':
        return <Loader2 className="h-4 w-4 animate-spin text-yellow-500" />;
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusText = (status: 'pending' | 'success' | 'error') => {
    switch (status) {
      case 'pending':
        return 'Testando...';
      case 'success':
        return 'Funcionando';
      case 'error':
        return 'Erro';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Teste de API</h3>
        <button
          onClick={runTests}
          disabled={isTesting}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isTesting
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          <Play className="h-4 w-4" />
          <span>{isTesting ? 'Testando...' : 'Testar Conexão'}</span>
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            {getStatusIcon(testResult.health)}
            <span className="font-medium">Health Endpoint</span>
            <span className="text-sm text-gray-500">/health</span>
          </div>
          <span className={`text-sm font-medium ${
            testResult.health === 'success' ? 'text-green-600' :
            testResult.health === 'error' ? 'text-red-600' : 'text-yellow-600'
          }`}>
            {getStatusText(testResult.health)}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            {getStatusIcon(testResult.charts)}
            <span className="font-medium">Charts Endpoint</span>
            <span className="text-sm text-gray-500">/charts/pie</span>
          </div>
          <span className={`text-sm font-medium ${
            testResult.charts === 'success' ? 'text-green-600' :
            testResult.charts === 'error' ? 'text-red-600' : 'text-yellow-600'
          }`}>
            {getStatusText(testResult.charts)}
          </span>
        </div>

        {testResult.error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700">
              <strong>Erro:</strong> {testResult.error}
            </p>
          </div>
        )}

        <div className="text-xs text-gray-500">
          <p><strong>URL Base:</strong> http://localhost:3000</p>
          <p><strong>Endpoints:</strong> /health, /charts/{'{type}'}</p>
        </div>
      </div>
    </div>
  );
}
