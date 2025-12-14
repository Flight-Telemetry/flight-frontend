import { Flight } from './flight';
import { FlightTelemetry } from './telemetry';
import { TelemetryEvent } from './websocket';

export interface FlightContextState {
  flights: Flight[];
  telemetry: FlightTelemetry;
  loading: boolean;
  error: string | null;
}

export type FlightAction =
  | { type: 'FETCH_FLIGHTS_START' }
  | { type: 'FETCH_FLIGHTS_SUCCESS'; payload: Flight[] }
  | { type: 'FETCH_FLIGHTS_ERROR'; payload: string }
  | { type: 'UPDATE_TELEMETRY'; payload: { flightId: number; data: TelemetryEvent } }
  | { type: 'SET_STATUS'; payload: { flightId: number; status: string } }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null };

export interface FlightContextValue extends FlightContextState {
  dispatch: React.Dispatch<FlightAction>;
  fetchFlights: () => Promise<void>;
  updateTelemetry: (flightId: number, data: TelemetryEvent) => void;
}


