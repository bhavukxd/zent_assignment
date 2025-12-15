import { Gauge, Navigation } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface PerformanceMetricsProps {
  data: BatterySnapshot;
}

function PerformanceMetrics({ data }: PerformanceMetricsProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-neon-cyan/20 rounded-lg">
          <Gauge className="w-6 h-6 text-neon-cyan" />
        </div>
        <h3 className="text-xl font-bold text-white">Performance Metrics</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-cyan/50 transition-all text-center">
          <div className="p-3 bg-neon-cyan/20 rounded-lg w-fit mx-auto mb-3">
            <Navigation className="w-6 h-6 text-neon-cyan" />
          </div>
          <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Total Distance</p>
          <p className="text-3xl font-bold text-white">
            {data.total_distance.toFixed(1)}
            <span className="text-lg text-gray-400 ml-1">km</span>
          </p>
        </div>
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-green/50 transition-all text-center">
          <div className="p-3 bg-neon-green/20 rounded-lg w-fit mx-auto mb-3">
            <Gauge className="w-6 h-6 text-neon-green" />
          </div>
          <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Avg Speed</p>
          <p className="text-3xl font-bold text-white">
            {data.average_speed.toFixed(1)}
            <span className="text-lg text-gray-400 ml-1">km/h</span>
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-400 mb-4 font-medium">Voltage Statistics</p>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 text-center hover:border-neon-yellow/50 transition-all">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Min</p>
            <p className="text-lg font-bold text-neon-yellow">{data.voltage_min.toFixed(2)}V</p>
          </div>
          <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 text-center hover:border-neon-green/50 transition-all">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Avg</p>
            <p className="text-lg font-bold text-neon-green">{data.voltage_avg.toFixed(2)}V</p>
          </div>
          <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 text-center hover:border-neon-cyan/50 transition-all">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Max</p>
            <p className="text-lg font-bold text-neon-cyan">{data.voltage_max.toFixed(2)}V</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-yellow/50 transition-all">
        <p className="text-sm text-gray-400 mb-3 font-medium">Average Current</p>
        <p className="text-3xl font-bold text-neon-yellow">
          {data.current_avg.toFixed(2)}
          <span className="text-lg text-gray-400 ml-1">A</span>
        </p>
      </div>
    </div>
  );
}

export default PerformanceMetrics;
