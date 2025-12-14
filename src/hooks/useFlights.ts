import { useContext } from 'react';
import { FlightContext } from '../context/FlightContext';
import { Flight } from '../types/flight';

export interface UseFlightsReturn {
  flights: Flight[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useFlights(): UseFlightsReturn {
  const context = useContext(FlightContext);
  
  if (!context) {
    throw new Error('useFlights must be used within FlightProvider');
  }

  return {
    flights: context.flights,
    loading: context.loading,
    error: context.error,
    refetch: context.fetchFlights,
  };
}


