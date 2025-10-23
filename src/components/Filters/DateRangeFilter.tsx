import { Calendar, CalendarDays } from 'lucide-react';

interface DateRangeFilterProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
}

export function DateRangeFilter({ 
  startDate, 
  endDate, 
  onStartDateChange, 
  onEndDateChange 
}: DateRangeFilterProps) {
  const today = new Date().toISOString().split('T')[0];
  const lastMonth = new Date();
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  const lastMonthStr = lastMonth.toISOString().split('T')[0];

  // Validação: endDate não pode ser anterior a startDate
  const isDateRangeValid = startDate && endDate && startDate <= endDate;
  const isDateRangeTooLong = startDate && endDate && 
    (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24) > 365;

  const handleQuickSelect = (days: number) => {
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - days);
    
    onStartDateChange(start.toISOString().split('T')[0]);
    onEndDateChange(end.toISOString().split('T')[0]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Calendar className="h-5 w-5 text-gray-500" />
        <h3 className="text-sm font-medium text-gray-900">Período</h3>
      </div>

      {/* Seleção rápida */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => handleQuickSelect(7)}
          className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          7 dias
        </button>
        <button
          onClick={() => handleQuickSelect(30)}
          className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          30 dias
        </button>
        <button
          onClick={() => handleQuickSelect(90)}
          className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          90 dias
        </button>
        <button
          onClick={() => handleQuickSelect(365)}
          className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
        >
          1 ano
        </button>
      </div>

      {/* Seleção manual */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Data Inicial *
          </label>
          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="date"
              value={startDate}
              onChange={(e) => onStartDateChange(e.target.value)}
              max={endDate}
              required
              className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm ${
                !startDate ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            />
          </div>
          {!startDate && (
            <p className="text-xs text-red-600 mt-1">Data inicial é obrigatória</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Data Final *
          </label>
          <div className="relative">
            <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="date"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
              min={startDate}
              max={today}
              required
              className={`w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm ${
                !endDate ? 'border-red-300 bg-red-50' : 'border-gray-300'
              }`}
            />
          </div>
          {!endDate && (
            <p className="text-xs text-red-600 mt-1">Data final é obrigatória</p>
          )}
        </div>
      </div>

      {/* Validações */}
      {startDate && endDate && !isDateRangeValid && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-sm text-red-700">
            ⚠️ A data inicial deve ser anterior à data final
          </p>
        </div>
      )}

      {isDateRangeTooLong && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm text-yellow-700">
            ⚠️ O período não pode exceder 365 dias
          </p>
        </div>
      )}

      {isDateRangeValid && !isDateRangeTooLong && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <p className="text-sm text-green-700">
            ✅ Período válido: {Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24))} dias
          </p>
        </div>
      )}
    </div>
  );
}
