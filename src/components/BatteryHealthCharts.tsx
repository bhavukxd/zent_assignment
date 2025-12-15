import { Battery, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { BatterySnapshot } from '../types/api';

interface BatteryHealthChartsProps {
  data: BatterySnapshot;
}

function BatteryHealthCharts({ data }: BatteryHealthChartsProps) {
  const healthData = [
    {
      metric: 'SOC (%)',
      Average: data.average_soc,
      Min: data.min_soc,
      Max: data.max_soc,
    },
    {
      metric: 'SOH (%)',
      Average: data.average_soh,
      Min: data.min_soh,
      Max: data.max_soh,
    },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-neon-green/20 rounded-lg">
          <Battery className="w-6 h-6 text-neon-green" />
        </div>
        <h3 className="text-xl font-bold text-white">Battery Health Metrics</h3>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 hover:border-neon-cyan/50 transition-all">
          <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Avg SOC</p>
          <p className="text-2xl font-bold text-neon-cyan">{data.average_soc.toFixed(1)}%</p>
        </div>
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 hover:border-neon-green/50 transition-all">
          <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Avg SOH</p>
          <p className="text-2xl font-bold text-neon-green">{data.average_soh.toFixed(1)}%</p>
        </div>
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-4 hover:border-red-400/50 transition-all">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red-400" />
            <p className="text-xs text-gray-400 uppercase tracking-wide">SOH Drop</p>
          </div>
          <p className="text-2xl font-bold text-red-400">{data.soh_drop.toFixed(2)}%</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-dark-card/60 to-dark-bg/60 backdrop-blur-sm border border-dark-border rounded-xl p-4">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={healthData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2d3354" />
            <XAxis dataKey="metric" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a1f3a',
                border: '1px solid #2d3354',
                borderRadius: '12px',
                color: '#fff',
              }}
            />
            <Legend />
            <Bar dataKey="Min" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Average" fill="#06ffa5" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Max" fill="#00d4ff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BatteryHealthCharts;
