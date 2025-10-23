import { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { ChartType } from '../../types/api';

interface LayoutProps {
  children: React.ReactNode;
  selectedChartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
}

export function Layout({ children, selectedChartType, onChartTypeChange }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onMenuToggle={handleMenuToggle}
        isMenuOpen={isMenuOpen}
      />
      
      <div className="flex">
        <Sidebar
          isOpen={isMenuOpen}
          onClose={handleMenuClose}
          selectedChartType={selectedChartType}
          onChartTypeChange={onChartTypeChange}
        />
        
        <main className="flex-1 lg:ml-0">
          <div className="p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
