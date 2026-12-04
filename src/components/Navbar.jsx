import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Car, 
  Wrench, 
  FileText, 
  PieChart, 
  Smartphone, 
  Bell, 
  Menu, 
  X, 
  ChevronDown,
  Sparkles,
  Volume2,
  VolumeX,
  Gauge
} from 'lucide-react';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  activeCar, 
  vehicles, 
  onSelectCar, 
  onOpenMobileCompanion,
  soundEnabled,
  setSoundEnabled,
  onResetData
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [carDropdownOpen, setCarDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home' },
    { id: 'cockpit', label: 'Cockpit 911', badge: 'Live' },
    { id: 'garage', label: 'My Garage' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'documents', label: 'Documents' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'about', label: 'About' }
  ];

  const handleTabClick = (id) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#17191D]/90 backdrop-blur-xl border-b border-[#393B42] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleTabClick('landing')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#292B32] to-[#17191D] border border-[#393B42] group-hover:border-[#C7F36B] flex items-center justify-center transition-all duration-300 shadow-panel group-hover:shadow-lime-glow">
            <span className="font-mono font-black text-xl text-[#C7F36B] tracking-tighter">911</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span className="text-xl font-bold tracking-tight text-[#F5F5F5] group-hover:text-white transition-colors">
                AutoCare
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#C7F36B]/15 text-[#C7F36B] border border-[#C7F36B]/30">
                PRO
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#A5A6AC] tracking-wider uppercase">
              Precision Telemetry
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#202126]/80 p-1.5 rounded-full border border-[#393B42]">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 flex items-center space-x-1.5 ${
                  isActive
                    ? 'bg-[#292B32] text-[#C7F36B] border border-[#C7F36B]/40 shadow-sm'
                    : 'text-[#A5A6AC] hover:text-[#F5F5F5] hover:bg-[#292B32]/50'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] animate-ping" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions & Car Selector */}
        <div className="flex items-center space-x-3">
          
          {/* Active Car Pill Dropdown */}
          {activeCar && (
            <div className="relative hidden lg:block">
              <button
                onClick={() => setCarDropdownOpen(!carDropdownOpen)}
                className="flex items-center space-x-2.5 px-3 py-1.5 rounded-xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/50 transition-all text-xs"
              >
                <div 
                  className="w-2.5 h-2.5 rounded-full" 
                  style={{ backgroundColor: activeCar.colorHex || '#C7F36B' }}
                />
                <span className="font-semibold text-[#F5F5F5] truncate max-w-[110px]">
                  {activeCar.model}
                </span>
                <span className="font-mono text-[10px] text-[#A5A6AC] bg-[#17191D] px-1.5 py-0.5 rounded border border-[#393B42]">
                  {activeCar.plate}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#A5A6AC] transition-transform ${carDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {carDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#17191D] border border-[#393B42] rounded-2xl shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="px-3 py-2 text-[10px] uppercase font-mono tracking-wider text-[#A5A6AC] border-b border-[#393B42]/60">
                    Switch Active Garage Vehicle
                  </div>
                  <div className="space-y-1 mt-1">
                    {vehicles.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => {
                          onSelectCar(v.id);
                          setCarDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition-all ${
                          v.id === activeCar.id 
                            ? 'bg-[#292B32] text-[#C7F36B] border border-[#C7F36B]/30' 
                            : 'hover:bg-[#202126] text-[#F5F5F5]'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: v.colorHex || '#C7F36B' }} />
                          <div>
                            <div className="font-semibold">{v.brand} {v.model}</div>
                            <div className="text-[10px] font-mono text-[#A5A6AC]">{v.plate}</div>
                          </div>
                        </div>
                        {v.id === activeCar.id && (
                          <span className="text-[10px] font-mono text-[#C7F36B] uppercase font-bold">Active</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#393B42]/50">
                    <button
                      onClick={() => {
                        handleTabClick('garage');
                        setCarDropdownOpen(false);
                      }}
                      className="w-full text-center text-[11px] font-semibold text-[#C7F36B] hover:underline py-1"
                    >
                      + Add New Car to Garage
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Sound / Ambiance simulation toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Mute cockpit audio" : "Enable cockpit engine acoustics"}
            className="w-9 h-9 rounded-xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/40 flex items-center justify-center text-[#A5A6AC] hover:text-[#C7F36B] transition-all"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-[#C7F36B]" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Mobile Companion App Launcher */}
          <button
            onClick={onOpenMobileCompanion}
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-[#292B32] border border-[#393B42] hover:border-[#C7F36B]/50 hover:bg-[#292B32]/90 text-xs font-semibold text-[#F5F5F5] transition-all group"
          >
            <Smartphone className="w-4 h-4 text-[#C7F36B] group-hover:scale-110 transition-transform" />
            <span>Companion App</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="w-9 h-9 rounded-xl bg-[#202126] border border-[#393B42] hover:border-[#C7F36B]/40 flex items-center justify-center text-[#A5A6AC] hover:text-[#C7F36B] transition-all relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C7F36B] ring-2 ring-[#202126]" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-[#17191D] border border-[#393B42] rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in slide-in-from-top-2">
                <div className="flex items-center justify-between pb-2 border-b border-[#393B42]">
                  <span className="text-xs font-bold text-[#F5F5F5] font-mono uppercase tracking-wider">
                    Telemetrics & Alerts
                  </span>
                  <span className="text-[10px] font-mono text-[#C7F36B] bg-[#C7F36B]/10 px-2 py-0.5 rounded-full border border-[#C7F36B]/20">
                    2 Pending
                  </span>
                </div>
                <div className="space-y-2.5 mt-2.5">
                  <div className="p-2.5 rounded-xl bg-[#202126] border border-[#393B42]/80 hover:border-[#C7F36B]/30 transition-all">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#F5F5F5]">
                      <span>Scheduled Oil Service Due</span>
                      <span className="text-[#C7F36B] font-mono">In 24d</span>
                    </div>
                    <p className="text-[10px] text-[#A5A6AC] mt-1">
                      {activeCar?.brand} {activeCar?.model} reached recommended interval for Mobil 1 0W-40 renewal.
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#202126] border border-[#393B42]/80 hover:border-[#C7F36B]/30 transition-all">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#F5F5F5]">
                      <span>PUC Emission Certificate</span>
                      <span className="text-amber-400 font-mono">54d left</span>
                    </div>
                    <p className="text-[10px] text-[#A5A6AC] mt-1">
                      Emission inspection renewal reminder for plate {activeCar?.plate}.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Launch Cockpit CTA */}
          <button
            onClick={() => handleTabClick('cockpit')}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#C7F36B] hover:bg-[#b8eb55] text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lime-glow hover:scale-[1.02] active:scale-[0.98]"
          >
            <Gauge className="w-4 h-4" />
            <span className="hidden sm:inline">Launch Cockpit</span>
            <span className="sm:hidden">Cockpit</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-xl bg-[#202126] border border-[#393B42] flex items-center justify-center text-[#F5F5F5]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#17191D] border-b border-[#393B42] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  currentTab === item.id
                    ? 'bg-[#292B32] text-[#C7F36B] border border-[#C7F36B]/40'
                    : 'text-[#A5A6AC] hover:text-[#F5F5F5] hover:bg-[#202126]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#C7F36B] text-black font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#393B42] flex flex-col space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMobileCompanion();
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#292B32] border border-[#393B42] text-xs font-semibold text-[#F5F5F5]"
            >
              <Smartphone className="w-4 h-4 text-[#C7F36B]" />
              <span>Launch Companion Mobile App</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
