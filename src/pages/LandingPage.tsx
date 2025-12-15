import { useState } from 'react';
import { Battery, Activity } from 'lucide-react';
import { useSummary } from '../hooks/useApi';
import { ALLOWED_IMEIS } from '../services/api';
import Dashboard from './Dashboard.tsx';

function LandingPage() {
  const { data, isLoading, error } = useSummary();
  const [selected, setSelected] = useState<string | null>(null);

  if (selected) {
    return <Dashboard imei={selected} onBack={() => setSelected(null)} />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-bg via-dark-card to-dark-border">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-neon-cyan border-t-transparent mb-4"></div>
          <p className="text-gray-400 text-lg">Loading battery data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400">Error loading data: {(error as Error).message}</div>
      </div>
    );
  }

  const batteries = data?.summary.filter(battery => 
    ALLOWED_IMEIS.includes(battery.imei)
  ) || [];

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-dark-bg via-sidebar-bg to-dark-card">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="p-3 bg-neon-cyan/20 rounded-full">
              <Battery className="w-12 h-12 text-neon-cyan" />
            </div>
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-neon-yellow to-neon-green">
              ZENFINITY ENERGY
            </h1>
          </div>
          <p className="text-gray-300 text-xl mb-4">Advanced Battery Analytics Platform</p>
          <p className="text-white text-base max-w-3xl mx-auto mb-6">
            Monitor, analyze, and optimize your Li-ion battery performance with real-time insights and predictive analytics
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-green rounded-full"></div>
              {batteries.length} Active Batteries
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-cyan rounded-full"></div>
              Real-time Monitoring
            </span>
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-yellow rounded-full"></div>
              Predictive Analytics
            </span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-cyan transition-all">
            <div className="w-12 h-12 bg-neon-cyan/20 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-neon-cyan" />
            </div>
            <h3 className="text-white font-semibold mb-2">Cycle Analytics</h3>
            <p className="text-gray-400 text-sm">Detailed cycle-by-cycle performance tracking with temperature analysis</p>
          </div>
          <div className="bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-yellow transition-all">
            <div className="w-12 h-12 bg-neon-yellow/20 rounded-lg flex items-center justify-center mb-4">
              <Battery className="w-6 h-6 text-neon-yellow" />
            </div>
            <h3 className="text-white font-semibold mb-2">Health Monitoring</h3>
            <p className="text-gray-400 text-sm">Real-time SOC and SOH monitoring with predictive health insights</p>
          </div>
          <div className="bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-green transition-all">
            <div className="w-12 h-12 bg-neon-green/20 rounded-lg flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-neon-green" />
            </div>
            <h3 className="text-white font-semibold mb-2">Performance Metrics</h3>
            <p className="text-gray-400 text-sm">Speed, distance, and power consumption analytics</p>
          </div>
          <div className="bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-cyan transition-all">
            <div className="w-12 h-12 bg-neon-cyan/20 rounded-lg flex items-center justify-center mb-4">
              <Battery className="w-6 h-6 text-neon-cyan" />
            </div>
            <h3 className="text-white font-semibold mb-2">Safety Alerts</h3>
            <p className="text-gray-400 text-sm">Protection status and safety monitoring indicators</p>
          </div>
        </div>

        {/* Battery Selection */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">Select Battery to Monitor</h2>
          <p className="text-gray-400">Choose from your available battery devices</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {batteries.map((battery) => (
            <div
              key={battery.imei}
              onClick={() => setSelected(battery.imei)}
              className="bg-dark-card/90 backdrop-blur-sm border border-dark-border rounded-xl p-6 cursor-pointer hover:border-neon-cyan hover:shadow-lg hover:shadow-neon-cyan/20 transition-all transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-neon-green/20 rounded-lg">
                    <Battery className="w-6 h-6 text-neon-green" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide">Battery IMEI</p>
                    <p className="text-lg font-mono text-white">{battery.imei}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-xs text-gray-400 mb-1">Total Cycles</p>
                  <p className="text-2xl font-bold text-neon-cyan">{battery.total_cycles}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 mb-1">Latest Cycle</p>
                  <p className="text-2xl font-bold text-neon-yellow">{battery.last_cycle}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 mb-1">Avg SOH</p>
                  <p className="text-2xl font-bold text-neon-green">{battery.avg_soh_across_cycles.toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 mb-1">Avg SOC</p>
                  <p className="text-2xl font-bold text-white">{battery.avg_soc_across_cycles.toFixed(1)}%</p>
                </div>
              </div>

              <div className="text-center">
                <button className="w-full bg-gradient-to-r from-neon-cyan to-neon-yellow text-dark-bg font-semibold py-3 px-6 rounded-lg hover:from-neon-yellow hover:to-neon-cyan transition-all transform hover:scale-105">
                  View Dashboard →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
