import { useState } from 'react';
import { Thermometer } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { BatterySnapshot, TemperatureSamplingRate } from '../types/api';

interface TemperatureHistogramProps {
  data: BatterySnapshot;
}

function TemperatureHistogram({ data }: TemperatureHistogramProps) {
  const [samplingRate, setSamplingRate] = useState<TemperatureSamplingRate>('10deg');

  const getTemperatureData = () => {
    let dist;
    switch (samplingRate) {
      case '5deg':
        dist = data.temperature_dist_5deg;
        break;
      case '10deg':
        dist = data.temperature_dist_10deg;
        break;
      case '15deg':
        dist = data.temperature_dist_15deg;
        break;
      case '20deg':
        dist = data.temperature_dist_20deg;
        break;
    }

    if (!dist || typeof dist !== 'object') return [];

    return Object.entries(dist)
      .map(([range, minutes]) => ({
        range,
        minutes: Number(minutes.toFixed(2)),
      }))
      .sort((a, b) => {
        const aStart = parseInt(a.range.split('-')[0]);
        const bStart = parseInt(b.range.split('-')[0]);
        return aStart - bStart;
      });
  };

  const temperatureData = getTemperatureData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-neon-yellow/20 rounded-lg">
            <Thermometer className="w-6 h-6 text-neon-yellow" />
          </div>
          <h3 className="text-xl font-bold text-white">Temperature Distribution</h3>
        </div>
        <div className="flex gap-2">
          {(['5deg', '10deg', '15deg', '20deg'] as TemperatureSamplingRate[]).map((rate) => (
            <button
              key={rate}
              onClick={() => setSamplingRate(rate)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                samplingRate === rate
                  ? 'bg-gradient-to-r from-neon-cyan to-neon-yellow text-dark-bg shadow-lg'
                  : 'bg-dark-card/80 text-gray-400 hover:text-white border border-dark-border hover:border-neon-cyan/50'
              }`}
            >
              {rate.replace('deg', '°C')}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 mb-6 hover:border-neon-yellow/50 transition-all">
        <p className="text-sm text-gray-400 mb-3 font-medium">Average Temperature</p>
        <p className="text-4xl font-bold text-neon-yellow">
          {data.average_temperature.toFixed(1)}°C
        </p>
      </div>

      {temperatureData.length > 0 ? (
        <div className="bg-gradient-to-br from-dark-card/60 to-dark-bg/60 backdrop-blur-sm border border-dark-border rounded-xl p-4">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={temperatureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d3354" />
              <XAxis
                dataKey="range"
                stroke="#9ca3af"
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 12 }}
              />
              <YAxis stroke="#9ca3af" label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1f3a',
                  border: '1px solid #2d3354',
                  borderRadius: '12px',
                  color: '#fff',
                }}
                formatter={(value: number) => [`${value} min`, 'Time']}
              />
              <Bar dataKey="minutes" fill="#ff6b35" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-8 text-center">
          <Thermometer className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-400">No temperature data available for this sampling rate</p>
        </div>
      )}
    </div>
  );
}

export default TemperatureHistogram;
