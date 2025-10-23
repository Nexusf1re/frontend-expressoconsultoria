import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';
import type { ChartData, ChartType, PieDataPoint, SeriesResponse } from '../../types/api';

// Registra os componentes do Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface ChartComponentProps {
  type: ChartType;
  data: ChartData;
  isLoading?: boolean;
}

const colors = [
  '#3B82F6', // blue-500
  '#10B981', // emerald-500
  '#F59E0B', // amber-500
  '#EF4444', // red-500
  '#8B5CF6', // violet-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
  '#F97316', // orange-500
  '#EC4899', // pink-500
  '#6366F1', // indigo-500
];

const defaultOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12,
        },
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: 'white',
      bodyColor: 'white',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: true,
    },
  },
};

export function ChartComponent({ type, data, isLoading }: ChartComponentProps) {
  if (isLoading) {
    return (
      <div className="chart-container flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-500">Carregando gráfico...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="chart-container flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Nenhum dado disponível</p>
        </div>
      </div>
    );
  }

  const renderChart = () => {
    switch (type) {
      case 'pie':
        return renderPieChart();
      case 'bar':
        return renderBarChart();
      case 'line':
        return renderLineChart();
      case 'area':
        return renderAreaChart();
      default:
        return <div>Tipo de gráfico não suportado</div>;
    }
  };

  const renderPieChart = () => {
    const pieData = data as PieDataPoint[];
    
    const chartData = {
      labels: pieData.map(item => item.label),
      datasets: [{
        data: pieData.map(item => item.value),
        backgroundColor: colors.slice(0, pieData.length),
        borderColor: '#ffffff',
        borderWidth: 2,
        hoverOffset: 4,
      }],
    };

    return (
      <Doughnut
        data={chartData}
        options={{
          ...defaultOptions,
          cutout: '60%',
          plugins: {
            ...defaultOptions.plugins,
            legend: {
              ...defaultOptions.plugins.legend,
              position: 'bottom',
            },
          },
        }}
      />
    );
  };

  const renderBarChart = () => {
    const seriesData = data as SeriesResponse;
    
    const chartData = {
      labels: seriesData.labels,
      datasets: seriesData.datasets.map((dataset, index) => ({
        label: dataset.label,
        data: dataset.data,
        backgroundColor: colors[index % colors.length] + '80',
        borderColor: colors[index % colors.length],
        borderWidth: 1,
      })),
    };

    return (
      <Bar
        data={chartData}
        options={{
          ...defaultOptions,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.1)',
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
        }}
      />
    );
  };

  const renderLineChart = () => {
    const seriesData = data as SeriesResponse;
    
    const chartData = {
      labels: seriesData.labels,
      datasets: seriesData.datasets.map((dataset, index) => ({
        label: dataset.label,
        data: dataset.data,
        borderColor: colors[index % colors.length],
        backgroundColor: colors[index % colors.length] + '20',
        borderWidth: 2,
        fill: false,
        tension: 0.4,
        pointBackgroundColor: colors[index % colors.length],
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      })),
    };

    return (
      <Line
        data={chartData}
        options={{
          ...defaultOptions,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.1)',
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
        }}
      />
    );
  };

  const renderAreaChart = () => {
    const seriesData = data as SeriesResponse;
    
    const chartData = {
      labels: seriesData.labels,
      datasets: seriesData.datasets.map((dataset, index) => ({
        label: dataset.label,
        data: dataset.data,
        borderColor: colors[index % colors.length],
        backgroundColor: colors[index % colors.length] + '40',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: colors[index % colors.length],
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      })),
    };

    return (
      <Line
        data={chartData}
        options={{
          ...defaultOptions,
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                color: 'rgba(0, 0, 0, 0.1)',
              },
            },
            x: {
              grid: {
                display: false,
              },
            },
          },
        }}
      />
    );
  };

  return (
    <div className="chart-container">
      {renderChart()}
    </div>
  );
}
