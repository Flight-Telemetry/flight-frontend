import {
  API_URL,
  WS_HOST,
  WS_PORT,
  WS_KEY,
  WS_CLUSTER,
  WS_FORCE_TLS,
} from '../utils/constants';

export const config = {
  api: {
    baseURL: API_URL,
    flightsEndpoint: `${API_URL}/api/flights`,
  },
  websocket: {
    host: WS_HOST,
    port: WS_PORT,
    key: WS_KEY,
    cluster: WS_CLUSTER,
    forceTLS: WS_FORCE_TLS,
    enabled: true,
  },
} as const;


