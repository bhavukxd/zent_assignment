import { useState, useMemo } from 'react';
import { ArrowLeft, Battery } from 'lucide-react';
import { useSnapshots } from '../hooks/useApi';
import CycleStats from '../components/CycleStats';
import BatteryHealthCharts from '../components/BatteryHealthCharts';
import TemperatureHistogram from '../components/TemperatureHistogram';
import PerformanceMetrics from '../components/PerformanceMetrics';
import AlertsPanel from '../components/AlertsPanel';
import ChargingInsights from '../components/ChargingInsights';

interface DashboardProps {
  imei: string;
  onBack: () => void;
}

function Dashboard({ imei, onBack }: DashboardProps) {
  const { data: snapshots, isLoading } = useSnapshots(imei);
  
  const latestCycle = useMemo(() => {
    if (snapshots?.data && snapshots.data.length > 0) {
      return Math.max(...snapshots.data.map(s => s.cycle_number));
    }
    return 1;
  }, [snapshots]);
  
  const [selectedCycle, setSelectedCycle] = useState<number>(latestCycle);
  
  const currentData = useMemo(() => {
    if (!snapshots?.data) return null;
    return snapshots.data.find(s => s.cycle_number === selectedCycle) || snapshots.data[0];
  }, [snapshots, selectedCycle]);

  const cycles = snapshots?.data.map(s => s.cycle_number).sort((a, b) => b - a) || [];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-bg via-dark-card to-dark-border">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-neon-cyan border-t-transparent mb-4"></div>
          <p className="text-gray-400 text-lg">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg flex">
      {/* Sidebar */}
      <div className="w-80 bg-sidebar-bg border-r border-sidebar-border flex flex-col">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-neon-yellow/20 rounded-xl">
              <Battery className="w-8 h-8 text-neon-yellow" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Battery Intelligence Hub</h2>
              <p className="text-xs text-gray-400 font-mono">{imei}</p>
            </div>
          </div>

          {/* Cycle Selector */}
          <div className="space-y-3">
            <label className="text-sm text-gray-400 font-medium">Select Cycle</label>
            <select
              value={selectedCycle}
              onChange={(e) => setSelectedCycle(Number(e.target.value))}
              className="w-full bg-dark-card border border-sidebar-border rounded-lg px-4 py-3 text-white text-sm focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/20"
            >
              {cycles.map(cycle => (
                <option key={cycle} value={cycle} className="bg-dark-card">
                  Cycle {cycle}
                </option>
              ))}
            </select>
            <div className="text-center">
              <span className="text-2xl font-bold text-neon-cyan">{selectedCycle}</span>
              <p className="text-xs text-gray-400">Current Cycle</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-6">
          <div className="space-y-2">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-4">Analytics</div>
            <div className="space-y-1">
              <div className="flex items-center gap-3 p-3 bg-neon-cyan/10 border border-neon-cyan/30 rounded-lg">
                <div className="w-2 h-2 bg-neon-cyan rounded-full"></div>
                <span className="text-sm text-neon-cyan font-medium">Cycle Statistics</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-dark-card/50 border border-dark-border rounded-lg hover:border-neon-yellow/50 transition-all cursor-pointer">
                <div className="w-2 h-2 bg-neon-yellow rounded-full"></div>
                <span className="text-sm text-gray-400 hover:text-neon-yellow transition-colors">Health Metrics</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-dark-card/50 border border-dark-border rounded-lg hover:border-neon-green/50 transition-all cursor-pointer">
                <div className="w-2 h-2 bg-neon-green rounded-full"></div>
                <span className="text-sm text-gray-400 hover:text-neon-green transition-colors">Performance</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-dark-card/50 border border-dark-border rounded-lg hover:border-neon-cyan/50 transition-all cursor-pointer">
                <div className="w-2 h-2 bg-neon-cyan rounded-full"></div>
                <span className="text-sm text-gray-400 hover:text-neon-cyan transition-colors">Temperature</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-dark-card/50 border border-dark-border rounded-lg hover:border-neon-yellow/50 transition-all cursor-pointer">
                <div className="w-2 h-2 bg-neon-yellow rounded-full"></div>
                <span className="text-sm text-gray-400 hover:text-neon-yellow transition-colors">Charging</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-dark-card/50 border border-dark-border rounded-lg hover:border-red-400/50 transition-all cursor-pointer">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span className="text-sm text-gray-400 hover:text-red-400 transition-colors">Alerts</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Back Button */}
        <div className="p-6 border-t border-sidebar-border">
          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-3 text-gray-400 hover:text-neon-cyan transition-colors bg-dark-card/50 hover:bg-dark-card px-4 py-3 rounded-lg border border-dark-border hover:border-neon-cyan/50"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Batteries</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {currentData ? (
            <div className="space-y-8">
              {/* Cycle Stats - Hero Section */}
              <div className="bg-gradient-to-r from-dark-card via-dark-card/80 to-dark-card border border-dark-border rounded-2xl p-8">
                <CycleStats data={currentData} />
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-dark-card/90 to-dark-bg/90 backdrop-blur-sm border border-dark-border rounded-2xl p-6">
                  <BatteryHealthCharts data={currentData} />
                </div>
                <div className="bg-gradient-to-br from-dark-card/90 to-dark-bg/90 backdrop-blur-sm border border-dark-border rounded-2xl p-6">
                  <PerformanceMetrics data={currentData} />
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-dark-card/90 to-dark-bg/90 backdrop-blur-sm border border-dark-border rounded-2xl p-6">
                  <ChargingInsights data={currentData} />
                </div>
                <div className="bg-gradient-to-br from-dark-card/90 to-dark-bg/90 backdrop-blur-sm border border-dark-border rounded-2xl p-6">
                  <TemperatureHistogram data={currentData} />
                </div>
              </div>

              {/* Alerts - Full Width */}
              <div className="bg-gradient-to-br from-dark-card/90 to-dark-bg/90 backdrop-blur-sm border border-dark-border rounded-2xl p-6">
                <AlertsPanel data={currentData} />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <div className="w-20 h-20 bg-dark-border rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Battery className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">No Data Available</h3>
                <p className="text-gray-400 text-lg">No data available for cycle {selectedCycle}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
