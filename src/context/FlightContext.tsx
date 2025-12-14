import { createContext } from 'react';
import { FlightContextValue } from '../types/context';

export const FlightContext = createContext<FlightContextValue | undefined>(undefined);


