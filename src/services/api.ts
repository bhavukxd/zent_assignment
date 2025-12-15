import axios from 'axios';
import type { SnapshotsResponse, SummaryResponse } from '../types/api';

const BASE_URL = '';

export const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ALLOWED_IMEIS = ['865044073967657', '865044073949366'];

export const apiService = {
  getSummary: async () => {
    const response = await api.get<SummaryResponse>('/api/snapshots/summary');
    return response.data;
  },

  getSnapshots: async (imei: string, limit = 100, offset = 0) => {
    const response = await api.get<SnapshotsResponse>('/api/snapshots', {
      params: { imei, limit, offset },
    });
    return response.data;
  },
};
