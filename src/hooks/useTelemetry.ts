import { useContext } from 'react';
import { FlightContext } from '../context/FlightContext';
import { TelemetryState, ConnectionStatus } from '../types/telemetry';

export interface UseTelemetryReturn {
  telemetry: TelemetryState | null;
  status: ConnectionStatus;
  lastUpdate: Date | null;
}

export function useTelemetry(flightId: number): UseTelemetryReturn {
  const context = useContext(FlightContext);
  
  if (!context) {
    throw new Error('useTelemetry must be used within FlightProvider');
  }

  const telemetry = context.telemetry[flightId] || null;

  return {
    telemetry,
    status: telemetry?.status || 'WAITING',
    lastUpdate: telemetry?.timestamp ? new Date(telemetry.timestamp) : null,
  };
}


