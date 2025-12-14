import { ConnectionStatus } from '../types/flight';

export const getStatusColor = (status: ConnectionStatus): string => {
  const colors: Record<ConnectionStatus, string> = {
    WAITING: 'bg-gray-500',
    VALID: 'bg-green-500',
    CORRUPTED: 'bg-red-500',
    ERROR: 'bg-orange-500',
    CLOSED: 'bg-red-500',
  };
  
  return colors[status] || colors.WAITING;
};

export const getStatusTextColor = (status: ConnectionStatus): string => {
  const colors: Record<ConnectionStatus, string> = {
    WAITING: 'text-gray-500',
    VALID: 'text-green-500',
    CORRUPTED: 'text-red-500',
    ERROR: 'text-orange-500',
    CLOSED: 'text-red-500',
  };
  
  return colors[status] || colors.WAITING;
};

