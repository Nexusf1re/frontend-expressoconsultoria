import { 
  BarChart3, 
  PieChart, 
  LineChart, 
  AreaChart,
  Settings,
  X
} from 'lucide-react';
import type { ChartType } from '../../types/api';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  selectedChartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
}

const chartTypes = [
  { type: 'pie' as ChartType, label: 'Pizza', icon: PieChart },
  { type: 'bar' as ChartType, label: 'Barras', icon: BarChart3 },
  { type: 'line' as ChartType, label: 'Linha', icon: LineChart },
  { type: 'area' as ChartType, label: 'Área', icon: AreaChart },
];

export function Sidebar({ 
  isOpen, 
  onClose, 
  selectedChartType, 
  onChartTypeChange 
}: SidebarProps) {
  return (
    <>
      {/* Overlay para mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        {/* Header do Sidebar */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Tipos de Gráfico
            </h2>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Navegação */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            {chartTypes.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => {
                  onChartTypeChange(type);
                  onClose();
                }}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left
                  transition-colors duration-200
                  ${selectedChartType === type
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            <Settings className="h-5 w-5" />
            <span className="font-medium">Configurações</span>
          </button>
        </div>
      </aside>
    </>
  );
}
