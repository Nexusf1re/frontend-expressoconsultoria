import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Loader2 } from 'lucide-react';
import { apiService } from '../services/api';

interface StatusIndicatorProps {
  className?: string;
}

export function StatusIndicator({ className = '' }: StatusIndicatorProps) {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  const checkStatus = async () => {
    try {
      setStatus('checking');
      await apiService.getHealth();
      setStatus('online');
      setLastCheck(new Date());
    } catch (error) {
      console.error('❌ Backend offline:', error);
      setStatus('offline');
      setLastCheck(new Date());
    }
  };

  useEffect(() => {
    // Verificar status imediatamente
    checkStatus();
    
    // Verificar a cada 30 segundos quando online, a cada 10 segundos quando offline
    const getIntervalTime = () => status === 'offline' ? 10000 : 30000;
    
    const interval = setInterval(checkStatus, getIntervalTime());
    
    return () => clearInterval(interval);
  }, [status]);

  const getStatusIcon = () => {
    switch (status) {
      case 'checking':
        return <Loader2 className="h-4 w-4 animate-spin text-yellow-500" />;
      case 'online':
        return <Wifi className="h-4 w-4 text-green-500" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'checking':
        return 'Verificando...';
      case 'online':
        return 'Backend Online';
      case 'offline':
        return 'Backend Offline';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'checking':
        return 'text-yellow-600';
      case 'online':
        return 'text-green-600';
      case 'offline':
        return 'text-red-600';
    }
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {getStatusIcon()}
      <span className={`text-sm font-medium ${getStatusColor()}`}>
        {getStatusText()}
      </span>
      {lastCheck && (
        <span className="text-xs text-gray-500">
          ({lastCheck.toLocaleTimeString()})
        </span>
      )}
      <button
        onClick={checkStatus}
        className="text-xs text-blue-600 hover:text-blue-800 underline"
        disabled={status === 'checking'}
      >
        Verificar
      </button>
    </div>
  );
}
