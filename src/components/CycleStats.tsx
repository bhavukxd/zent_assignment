import { Calendar, Clock, TrendingUp } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface CycleStatsProps {
  data: BatterySnapshot;
}

function CycleStats({ data }: CycleStatsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-neon-cyan/20 rounded-lg">
          <TrendingUp className="w-6 h-6 text-neon-cyan" />
        </div>
        <h3 className="text-xl font-bold text-white">Cycle Statistics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-cyan/50 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-neon-cyan/20 rounded-lg">
              <TrendingUp className="w-4 h-4 text-neon-cyan" />
            </div>
            <p className="text-sm text-gray-400 font-medium">Cycle Number</p>
          </div>
          <p className="text-3xl font-bold text-white">{data.cycle_number}</p>
        </div>

        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-green/50 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-neon-green/20 rounded-lg">
              <Calendar className="w-4 h-4 text-neon-green" />
            </div>
            <p className="text-sm text-gray-400 font-medium">Start Time</p>
          </div>
          <p className="text-sm font-mono text-white">{formatDate(data.cycle_start_time)}</p>
        </div>

        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-yellow/50 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-neon-yellow/20 rounded-lg">
              <Calendar className="w-4 h-4 text-neon-yellow" />
            </div>
            <p className="text-sm text-gray-400 font-medium">End Time</p>
          </div>
          <p className="text-sm font-mono text-white">{formatDate(data.cycle_end_time)}</p>
        </div>

        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6 hover:border-neon-cyan/50 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-neon-cyan/20 rounded-lg">
              <Clock className="w-4 h-4 text-neon-cyan" />
            </div>
            <p className="text-sm text-gray-400 font-medium">Duration</p>
          </div>
          <p className="text-3xl font-bold text-white">
            {data.cycle_duration_hours.toFixed(1)}
            <span className="text-lg text-gray-400 ml-1">hrs</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CycleStats;
