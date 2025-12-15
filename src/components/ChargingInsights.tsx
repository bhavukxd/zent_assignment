import { Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { BatterySnapshot } from '../types/api';

interface ChargingInsightsProps {
  data: BatterySnapshot;
}

function ChargingInsights({ data }: ChargingInsightsProps) {
  const chargingData = [
    { name: 'Charging Events', value: data.charging_instances_count },
    { name: 'Non-Charging', value: Math.max(10 - data.charging_instances_count, 0) },
  ];

  const COLORS = ['#06ffa5', '#2d3354'];

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-neon-green/20 rounded-lg">
          <Zap className="w-6 h-6 text-neon-green" />
        </div>
        <h3 className="text-xl font-bold text-white">Charging Insights</h3>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-5 hover:border-neon-green/50 transition-all">
            <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Charging Events</p>
            <p className="text-3xl font-bold text-neon-green">{data.charging_instances_count}</p>
          </div>
          <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-5 hover:border-neon-cyan/50 transition-all">
            <p className="text-xs text-gray-400 mb-2 uppercase tracking-wide">Avg Start SOC</p>
            <p className="text-3xl font-bold text-neon-cyan">
              {data.average_charge_start_soc.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-dark-card/60 to-dark-bg/60 backdrop-blur-sm border border-dark-border rounded-xl p-4">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={chargingData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={false}
                outerRadius={70}
                fill="#8884d8"
                dataKey="value"
              >
                {chargingData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1f3a',
                  border: '1px solid #2d3354',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Legend
                wrapperStyle={{
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-5 hover:border-neon-yellow/50 transition-all">
          <p className="text-sm text-gray-400 mb-3 font-medium">Charging Pattern Analysis</p>
          <p className="text-sm text-white leading-relaxed">
            Battery was charged <span className="text-neon-green font-semibold">{data.charging_instances_count}</span> time(s) during this cycle,
            typically starting at <span className="text-neon-cyan font-semibold">{data.average_charge_start_soc.toFixed(1)}%</span> SOC.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ChargingInsights;
