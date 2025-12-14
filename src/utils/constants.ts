export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';
export const WS_HOST = import.meta.env.VITE_WS_HOST || 'localhost';
export const WS_PORT = import.meta.env.VITE_WS_PORT || '8080'; // Default to Reverb port
export const WS_KEY = import.meta.env.VITE_WS_KEY || '';
export const WS_CLUSTER = import.meta.env.VITE_WS_CLUSTER || ''; // Empty for Reverb
export const WS_FORCE_TLS = import.meta.env.VITE_WS_FORCE_TLS === 'true';

