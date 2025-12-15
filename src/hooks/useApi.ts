import { useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';

export const useSummary = () => {
  return useQuery({
    queryKey: ['summary'],
    queryFn: () => apiService.getSummary(),
  });
};

export const useSnapshots = (imei: string, limit = 100, offset = 0) => {
  return useQuery({
    queryKey: ['snapshots', imei, limit, offset],
    queryFn: () => apiService.getSnapshots(imei, limit, offset),
    enabled: !!imei,
  });
};
