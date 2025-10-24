import { BarChart3, Menu } from 'lucide-react';
import { StatusIndicator } from '../StatusIndicator';

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </button>
        
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-primary-100 rounded-lg">
            <BarChart3 className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              Expresso Consultoria
            </h1>
            <p className="text-sm text-gray-500">Dashboard Analytics</p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <StatusIndicator className="hidden sm:flex" />
      </div>
    </header>
  );
}
