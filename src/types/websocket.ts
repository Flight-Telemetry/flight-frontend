import { ConnectionStatus, TelemetryData } from './telemetry';

export interface TelemetryEvent {
  flightId: number;
  flightNumber: string;
  status: ConnectionStatus;
  data: TelemetryData;
  packetNumber: number;
  timestamp: string;
  errors?: string[];
}

