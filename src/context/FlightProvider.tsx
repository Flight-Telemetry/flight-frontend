import { useReducer, useEffect, ReactNode } from 'react';
import type { ConnectionStatus } from '../types/flight';
import { FlightContext } from './FlightContext';
import { FlightContextState, FlightAction, FlightContextValue } from '../types/context';
import { TelemetryEvent } from '../types/websocket';
import { apiService } from '../services/api';
import { websocketService } from '../services/websocket';

const initialState: FlightContextState = {
  flights: [],
  telemetry: {},
  loading: false,
  error: null,
};

function flightReducer(
  state: FlightContextState,
  action: FlightAction
): FlightContextState {
  switch (action.type) {
    case 'FETCH_FLIGHTS_START':
      return { ...state, loading: true, error: null };
    
    case 'FETCH_FLIGHTS_SUCCESS':
      return {
        ...state,
        flights: action.payload,
        loading: false,
        error: null,
        // Initialize telemetry state for each flight with WAITING status
        telemetry: action.payload.reduce((acc, flight) => {
          acc[flight.id] = {
            status: 'WAITING',
            data: {
              altitude: 0,
              speed: 0,
              acceleration: 0,
              thrust: 0,
              temperature: 0,
            },
            packetNumber: 0,
            timestamp: new Date().toISOString(),
          };
          return acc;
        }, {} as typeof state.telemetry),
      };
    
    case 'FETCH_FLIGHTS_ERROR':
      return { ...state, loading: false, error: action.payload };
    
    case 'UPDATE_TELEMETRY':
      return {
        ...state,
        telemetry: {
          ...state.telemetry,
          [action.payload.flightId]: {
            status: action.payload.data.status,
            data: action.payload.data.data,
            packetNumber: action.payload.data.packetNumber,
            timestamp: action.payload.data.timestamp,
            errors: action.payload.data.errors || [],
          },
        },
      };
    
    case 'SET_STATUS':
      return {
        ...state,
        telemetry: {
          ...state.telemetry,
          [action.payload.flightId]: {
            ...state.telemetry[action.payload.flightId],
            status: action.payload.status as ConnectionStatus,
          },
        },
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    default:
      return state;
  }
}

interface FlightProviderProps {
  children: ReactNode;
}

export function FlightProvider({ children }: FlightProviderProps) {
  const [state, dispatch] = useReducer(flightReducer, initialState);

  const fetchFlights = async (): Promise<void> => {
    dispatch({ type: 'FETCH_FLIGHTS_START' });
    try {
      const flights = await apiService.getFlights();
      dispatch({ type: 'FETCH_FLIGHTS_SUCCESS', payload: flights });
      
      // Subscribe to WebSocket for each flight
      flights.forEach((flight) => {
        websocketService.subscribeToFlight(flight.id, (data: TelemetryEvent) => {
          dispatch({ type: 'UPDATE_TELEMETRY', payload: { flightId: flight.id, data } });
        });
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch flights';
      dispatch({ type: 'FETCH_FLIGHTS_ERROR', payload: message });
    }
  };

  const updateTelemetry = (flightId: number, data: TelemetryEvent): void => {
    dispatch({ type: 'UPDATE_TELEMETRY', payload: { flightId, data } });
  };

  useEffect(() => {
    // Connect WebSocket on mount
    websocketService.connect();
    
    // Fetch flights on mount
    fetchFlights();

    // Cleanup on unmount
    return () => {
      try {
        websocketService.disconnect();
      } catch {
        // Silently ignore errors during cleanup
      }
    };
  }, []);

  const value: FlightContextValue = {
    ...state,
    dispatch,
    fetchFlights,
    updateTelemetry,
  };

  return (
    <FlightContext.Provider value={value}>
      {children}
    </FlightContext.Provider>
  );
}

