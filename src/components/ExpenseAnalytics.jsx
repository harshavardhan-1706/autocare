import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  Fuel, 
  Wrench, 
  ShieldCheck, 
  Plus, 
  Calendar, 
  Trash2, 
  ArrowUpRight, 
  Sparkles,
  PieChart as PieIcon,
  BarChart3
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

// Register ChartJS modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function ExpenseAnalytics({ 
  activeCar, 
  expenses, 
  onOpenAddExpense, 
  onDeleteExpense 
}) {
  const [selectedYear, setSelectedYear] = useState('2026');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');

  // Filter expenses by activeCar
  const carExpenses = expenses.filter(exp => !exp.vehicleId || exp.vehicleId === activeCar.id);
  
  // Calculate Totals by Category
  const totalAmount = carExpenses.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  
  const fuelTotal = carExpenses
    .filter(e => e.category === 'Fuel')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const serviceTotal = carExpenses
    .filter(e => e.category === 'Service')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const repairTotal = carExpenses
    .filter(e => e.category === 'Repairs & Parts' || e.category === 'Tyres')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const insuranceTotal = carExpenses
    .filter(e => e.category === 'Insurance' || e.category === 'Detailing')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  // Filtered expense table list
  const filteredList = activeCategoryFilter === 'All'
    ? carExpenses
    : carExpenses.filter(e => e.category === activeCategoryFilter);

  // Bar Chart Data (Monthly trends in lime green)
  const monthlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Fuel & Charging ($)',
        data: [130, 125, 140, 135, 150, 160, 138, 145, 130, 155, 142, 60],
        backgroundColor: '#C7F36B',
        borderRadius: 8,
        barThickness: 16
      },
      {
        label: 'Service & Maintenance ($)',
        data: [0, 0, 365, 0, 0, 1850, 0, 0, 450, 680, 0, 650],
        backgroundColor: '#38bdf8',
        borderRadius: 8,
        barThickness: 16
      },
      {
        label: 'Tyres & Performance Upgrades ($)',
        data: [0, 0, 0, 0, 600, 520, 0, 1250, 0, 0, 0, 0],
        backgroundColor: '#f59e0b',
        borderRadius: 8,
        barThickness: 16
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#A5A6AC',
          font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' },
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: '#17191D',
        borderColor: '#393B42',
        borderWidth: 1,
        titleColor: '#F5F5F5',
        bodyColor: '#C7F36B',
        bodyFont: { family: 'JetBrains Mono', weight: 'bold' },
        padding: 12,
        cornerRadius: 12
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(57, 59, 66, 0.3)' },
        ticks: { color: '#A5A6AC', font: { family: 'JetBrains Mono', size: 10 } }
      },
      y: {
        grid: { color: 'rgba(57, 59, 66, 0.3)' },
        ticks: { 
          color: '#A5A6AC', 
          font: { family: 'JetBrains Mono', size: 10 },
          callback: (value) => `$${value}`
        }
      }
    }
  };

  // Doughnut Chart Data (Category Distribution)
  const doughnutData = {
    labels: ['Fuel', 'Service', 'Repairs & Tyres', 'Insurance & Detailing'],
    datasets: [
      {
        data: [
          fuelTotal || 1, 
          serviceTotal || 1, 
          repairTotal || 1, 
          insuranceTotal || 1
        ],
        backgroundColor: ['#C7F36B', '#38bdf8', '#f59e0b', '#a855f7'],
        borderColor: '#17191D',
        borderWidth: 3,
        hoverOffset: 6
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#A5A6AC',
          font: { family: 'Plus Jakarta Sans', size: 10 },
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: '#17191D',
        borderColor: '#393B42',
        borderWidth: 1,
        titleColor: '#F5F5F5',
        bodyColor: '#C7F36B',
        bodyFont: { family: 'JetBrains Mono' },
        padding: 10,
        cornerRadius: 10
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-500">
      
      {/* Header & Log Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#393B42]">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#C7F36B]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C7F36B]">
              Financial Telemetry
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight mt-1">
            Expense Analytics
          </h1>
          <p className="text-xs sm:text-sm text-[#A5A6AC] mt-1">
            Cost telemetry, fuel efficiency logs, and total cost of ownership for <span className="text-[#F5F5F5] font-semibold">{activeCar.brand} {activeCar.model}</span>.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Year selector */}
          <div className="flex items-center space-x-1 bg-[#202126] p-1 rounded-xl border border-[#393B42]">
            {['2026', '2025', 'All Time'].map(yr => (
              <button
                key={yr}
                onClick={() => setSelectedYear(yr)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                  selectedYear === yr
                    ? 'bg-[#C7F36B] text-black shadow-lime-glow'
                    : 'text-[#A5A6AC] hover:text-[#F5F5F5]'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          <button
            onClick={onOpenAddExpense}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-2xl bg-[#C7F36B] hover:bg-[#b5e856] text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-lime-glow hover:scale-105 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Expense</span>
          </button>
        </div>
      </div>

      {/* METRIC CARDS (Total, Monthly, Fuel, Repair, Service) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        {/* Total Expenses */}
        <div className="glass-card p-4 rounded-3xl col-span-2 sm:col-span-1">
          <div className="flex items-center justify-between text-[#A5A6AC]">
            <span className="text-[10px] font-mono uppercase">Total Ledger</span>
            <DollarSign className="w-4 h-4 text-[#C7F36B]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#F5F5F5] mt-2">
            ${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 0 })}
          </div>
          <span className="text-[10px] font-mono text-[#C7F36B] block mt-1">
            {carExpenses.length} Receipts Tracked
          </span>
        </div>

        {/* Monthly Avg */}
        <div className="glass-card p-4 rounded-3xl">
          <div className="flex items-center justify-between text-[#A5A6AC]">
            <span className="text-[10px] font-mono uppercase">Monthly Avg</span>
            <TrendingUp className="w-4 h-4 text-[#38bdf8]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#F5F5F5] mt-2">
            ${Math.round(totalAmount / 11).toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-[#A5A6AC] block mt-1">
            Estimated 2026 Run Rate
          </span>
        </div>

        {/* Fuel Expenses */}
        <div className="glass-card p-4 rounded-3xl">
          <div className="flex items-center justify-between text-[#A5A6AC]">
            <span className="text-[10px] font-mono uppercase">Fuel / Energy</span>
            <Fuel className="w-4 h-4 text-[#C7F36B]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#F5F5F5] mt-2">
            ${fuelTotal.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-[#C7F36B] block mt-1">
            {Math.round((fuelTotal / (totalAmount || 1)) * 100)}% of total
          </span>
        </div>

        {/* Repair & Parts */}
        <div className="glass-card p-4 rounded-3xl">
          <div className="flex items-center justify-between text-[#A5A6AC]">
            <span className="text-[10px] font-mono uppercase">Repairs & Tyres</span>
            <Wrench className="w-4 h-4 text-[#f59e0b]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#F5F5F5] mt-2">
            ${repairTotal.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-[#f59e0b] block mt-1">
            OEM Parts & Michelin
          </span>
        </div>

        {/* Scheduled Service */}
        <div className="glass-card p-4 rounded-3xl">
          <div className="flex items-center justify-between text-[#A5A6AC]">
            <span className="text-[10px] font-mono uppercase">Service Cost</span>
            <ShieldCheck className="w-4 h-4 text-[#38bdf8]" />
          </div>
          <div className="font-mono text-2xl font-bold text-[#F5F5F5] mt-2">
            ${serviceTotal.toLocaleString()}
          </div>
          <span className="text-[10px] font-mono text-[#38bdf8] block mt-1">
            Factory Inspections
          </span>
        </div>

      </div>

      {/* CHARTS ROW (Bar Chart + Category Doughnut) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Monthly Trend Bar Chart */}
        <div className="lg:col-span-8 glass-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-[#C7F36B]" />
              <h3 className="text-sm font-bold text-[#F5F5F5] uppercase font-mono tracking-wider">
                Monthly Expenditure Analysis (2026)
              </h3>
            </div>
            <span className="text-[11px] font-mono text-[#C7F36B] bg-[#C7F36B]/15 px-2.5 py-0.5 rounded-full border border-[#C7F36B]/30">
              Lime Accented
            </span>
          </div>

          <div className="h-72 w-full pt-2">
            <Bar data={monthlyData} options={barOptions} />
          </div>
        </div>

        {/* Category Distribution Doughnut */}
        <div className="lg:col-span-4 glass-card p-6 rounded-3xl space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PieIcon className="w-4 h-4 text-[#C7F36B]" />
              <h3 className="text-sm font-bold text-[#F5F5F5] uppercase font-mono tracking-wider">
                Cost Allocation
              </h3>
            </div>
          </div>

          <div className="relative h-60 w-full flex items-center justify-center">
            <Doughnut data={doughnutData} options={doughnutOptions} />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-10px]">
              <span className="text-[10px] font-mono text-[#A5A6AC] uppercase">TOTAL</span>
              <span className="font-mono text-xl font-black text-[#F5F5F5]">
                ${Math.round(totalAmount / 1000)}k
              </span>
            </div>
          </div>

          <div className="text-[11px] text-[#A5A6AC] text-center font-mono pt-2 border-t border-[#393B42]/50">
            Fuel and scheduled track prep represent 72% of operational costs.
          </div>
        </div>

      </div>

      {/* DETAILED EXPENSE LEDGER */}
      <div className="glass-card rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#393B42]">
          <h3 className="text-base font-bold text-[#F5F5F5]">
            Itemized Expense Receipts
          </h3>

          <div className="flex items-center space-x-2 overflow-x-auto">
            {['All', 'Fuel', 'Service', 'Repairs & Parts', 'Tyres', 'Insurance'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategoryFilter(cat)}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-semibold transition-all ${
                  activeCategoryFilter === cat
                    ? 'bg-[#C7F36B] text-black font-bold shadow-lime-glow'
                    : 'bg-[#202126] text-[#A5A6AC] hover:text-[#F5F5F5] border border-[#393B42]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#393B42]/50">
          {filteredList.map((exp) => (
            <div key={exp.id} className="py-3.5 flex items-center justify-between text-xs group">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-[#202126] text-[#C7F36B] border border-[#393B42] flex items-center justify-center flex-shrink-0">
                  {exp.category === 'Fuel' ? <Fuel className="w-4 h-4" /> : <Wrench className="w-4 h-4" />}
                </div>
                <div>
                  <div className="font-bold text-[#F5F5F5] group-hover:text-[#C7F36B] transition-colors">
                    {exp.title}
                  </div>
                  <div className="text-[11px] text-[#A5A6AC] font-mono mt-0.5">
                    {exp.date} · {exp.vendor} {exp.odometer ? `· ${exp.odometer.toLocaleString()} km` : ''}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <span className="font-mono text-sm font-bold text-[#F5F5F5]">
                  ${Number(exp.amount).toFixed(2)}
                </span>
                <button
                  onClick={() => onDeleteExpense(exp.id)}
                  className="w-7 h-7 rounded-lg bg-[#202126] hover:bg-rose-950/40 text-[#A5A6AC] hover:text-rose-400 border border-[#393B42] flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                  title="Delete expense"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
