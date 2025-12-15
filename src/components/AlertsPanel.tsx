import { AlertTriangle, Shield } from 'lucide-react';
import type { BatterySnapshot } from '../types/api';

interface AlertsPanelProps {
  data: BatterySnapshot;
}

function AlertsPanel({ data }: AlertsPanelProps) {
  const hasWarnings = data.alert_details?.warnings && Array.isArray(data.alert_details.warnings) && data.alert_details.warnings.length > 0;
  const hasProtections = data.alert_details?.protections && Array.isArray(data.alert_details.protections) && data.alert_details.protections.length > 0;
  const hasAlerts = hasWarnings || hasProtections;

  if (!hasAlerts) {
    return (
      <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-neon-green/30 rounded-xl p-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-neon-green/20 rounded-xl">
            <Shield className="w-8 h-8 text-neon-green" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">System Status</h3>
            <p className="text-neon-green font-medium">All systems normal - No warnings or protections active</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-red-400/20 rounded-lg">
          <AlertTriangle className="w-6 h-6 text-red-400" />
        </div>
        <h3 className="text-xl font-bold text-white">Alerts & Safety</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-neon-yellow/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-neon-yellow" />
            </div>
            <h4 className="text-lg font-semibold text-white">Warnings</h4>
            <span className="ml-auto bg-neon-yellow/20 text-neon-yellow text-xs font-bold px-3 py-1 rounded-full">
              {data.alert_details?.warnings?.length || 0}
            </span>
          </div>

          {hasWarnings ? (
            <div className="space-y-3">
              {data.alert_details?.warnings?.map((warning, index) => (
                <div
                  key={index}
                  className="bg-neon-yellow/10 border border-neon-yellow/30 rounded-lg p-4 text-sm text-yellow-100 hover:bg-neon-yellow/15 transition-all"
                >
                  {warning}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Shield className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-400 text-sm">No warnings</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-dark-card/80 to-dark-bg/80 backdrop-blur-sm border border-dark-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-400/20 rounded-lg">
              <Shield className="w-5 h-5 text-red-400" />
            </div>
            <h4 className="text-lg font-semibold text-white">Protections</h4>
            <span className="ml-auto bg-red-400/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full">
              {data.alert_details?.protections?.length || 0}
            </span>
          </div>

          {hasProtections ? (
            <div className="space-y-3">
              {data.alert_details?.protections?.map((protection, index) => (
                <div
                  key={index}
                  className="bg-red-400/10 border border-red-400/30 rounded-lg p-4 text-sm text-red-100 hover:bg-red-400/15 transition-all"
                >
                  {protection}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Shield className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-400 text-sm">No protections active</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AlertsPanel;
