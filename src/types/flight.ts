export interface Flight {
  id: number;
  model: string;
  flightNumber: string;
  origin: string;
  destination: string;
  telemetryPort: number;
}

export type ConnectionStatus = 
  | 'WAITING' 
  | 'VALID' 
  | 'CORRUPTED' 
  | 'ERROR' 
  | 'CLOSED';


