import { ConnectionStatus } from './flight';

export type { ConnectionStatus };

export interface TelemetryData {
  altitude: number;
  speed: number;
  acceleration: number;
  thrust: number;
  temperature: number;
}

export interface TelemetryState {
  status: ConnectionStatus;
  data: TelemetryData;
  packetNumber: number;
  timestamp: string;
  errors?: string[];
}

export interface FlightTelemetry {
  [flightId: number]: TelemetryState;
}

