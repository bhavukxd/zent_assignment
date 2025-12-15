export interface TemperatureDistribution {
  [key: string]: number;
}

export interface AlertDetails {
  warnings: string[];
  protections: string[];
}

export interface BatterySnapshot {
  imei: string;
  cycle_number: number;
  cycle_start_time: string;
  cycle_end_time: string;
  cycle_duration_hours: number;
  data_points_count: number;
  soh_drop: number;
  average_soc: number;
  min_soc: number;
  max_soc: number;
  average_soh: number;
  min_soh: number;
  max_soh: number;
  average_temperature: number;
  temperature_dist_5deg: TemperatureDistribution;
  temperature_dist_10deg: TemperatureDistribution;
  temperature_dist_15deg: TemperatureDistribution;
  temperature_dist_20deg: TemperatureDistribution;
  total_distance: number;
  average_speed: number;
  max_speed: number;
  charging_instances_count: number;
  average_charge_start_soc: number;
  voltage_avg: number;
  voltage_min: number;
  voltage_max: number;
  current_avg: number;
  alert_details: AlertDetails;
  warning_count: number;
  protection_count: number;
  created_at: string;
}

export interface BatterySummary {
  imei: string;
  total_cycles: number;
  first_cycle: number;
  last_cycle: number;
  avg_soc_across_cycles: number;
  avg_soh_across_cycles: number;
  avg_temp_across_cycles: number;
  total_distance_all_cycles: number;
  total_charging_instances: number;
  first_cycle_time: string;
  last_cycle_time: string;
}

export interface SnapshotsResponse {
  success: boolean;
  data: BatterySnapshot[];
  count: number;
}

export interface SummaryResponse {
  success: boolean;
  summary: BatterySummary[];
  total_batteries: number;
}

export type TemperatureSamplingRate = '5deg' | '10deg' | '15deg' | '20deg';
