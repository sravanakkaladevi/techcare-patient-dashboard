import React, { useState } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler 
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { ChevronDown, ArrowUp, ArrowDown } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function BloodPressureChart({ diagnosisHistory }) {
  const [timeframe, setTimeframe] = useState(6); // 6 months default
  const [showDropdown, setShowDropdown] = useState(false);

  // Slice history data based on selected timeframe
  const historyData = [...(diagnosisHistory || [])].slice(0, timeframe).reverse();

  const labels = historyData.map(item => `${item.month.substring(0, 3)}, ${item.year}`);
  const systolicData = historyData.map(item => item.blood_pressure?.systolic?.value || 0);
  const diastolicData = historyData.map(item => item.blood_pressure?.diastolic?.value || 0);

  const latestEntry = historyData[historyData.length - 1] || {};
  const latestSystolic = latestEntry.blood_pressure?.systolic || { value: 160, levels: 'Higher than Average' };
  const latestDiastolic = latestEntry.blood_pressure?.diastolic || { value: 78, levels: 'Lower than Average' };

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#E66FD2',
        backgroundColor: '#C66FEF',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#E66FD2',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8C6FE6',
        backgroundColor: '#8C6FE6',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#072635',
        titleFont: { family: 'Manrope', size: 12, weight: 'bold' },
        bodyFont: { family: 'Manrope', size: 12 },
        padding: 10,
        cornerRadius: 8,
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { 
          font: { family: 'Manrope', size: 12, weight: '400' }, 
          color: () => getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#072635'
        }
      },
      y: {
        min: 60,
        max: 180,
        ticks: { 
          stepSize: 20, 
          font: { family: 'Manrope', size: 12, weight: '400' }, 
          color: () => getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim() || '#072635'
        },
        grid: { color: '#CBC8D4', drawBorder: false }
      }
    }
  };

  return (
    <div className="bp-chart-box">
      {/* Left side: Chart */}
      <div className="chart-left-container">
        <div className="chart-header" style={{ position: 'relative' }}>
          <h3 className="card-title-sm">Blood Pressure</h3>
          <div style={{ position: 'relative' }}>
            <button 
              className="time-dropdown-btn"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              Last {timeframe === 12 ? '12 months' : timeframe === 24 ? 'All Time' : '6 months'}
              <ChevronDown size={16} />
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <button onClick={() => { setTimeframe(6); setShowDropdown(false); }}>Last 6 months</button>
                <button onClick={() => { setTimeframe(12); setShowDropdown(false); }}>Last 12 months</button>
                <button onClick={() => { setTimeframe(24); setShowDropdown(false); }}>All Records</button>
              </div>
            )}
          </div>
        </div>
        <div className="chart-wrapper">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Right side: Readouts */}
      <div className="bp-readouts">
        <div className="bp-readout-item">
          <div className="readout-header">
            <span className="indicator-dot systolic"></span>
            <span className="readout-title">Systolic</span>
          </div>
          <div className="readout-value">{latestSystolic.value}</div>
          <div className="readout-status">
            {latestSystolic.levels?.toLowerCase().includes('higher') && <ArrowUp size={14} fill="#072635" />}
            {latestSystolic.levels?.toLowerCase().includes('lower') && <ArrowDown size={14} fill="#072635" />}
            <span>{latestSystolic.levels}</span>
          </div>
        </div>

        <div className="divider-horizontal"></div>

        <div className="bp-readout-item">
          <div className="readout-header">
            <span className="indicator-dot diastolic"></span>
            <span className="readout-title">Diastolic</span>
          </div>
          <div className="readout-value">{latestDiastolic.value}</div>
          <div className="readout-status">
            {latestDiastolic.levels?.toLowerCase().includes('higher') && <ArrowUp size={14} fill="#072635" />}
            {latestDiastolic.levels?.toLowerCase().includes('lower') && <ArrowDown size={14} fill="#072635" />}
            <span>{latestDiastolic.levels}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
