import { Flight } from '../../types/flight';
import { StatusBadge } from '../common/StatusBadge';
import { useTelemetry } from '../../hooks/useTelemetry';
import { formatNumber, formatTimestamp } from '../../utils/formatters';
import { Plane } from 'lucide-react';

interface FlightCardProps {
  flight: Flight;
}

export function FlightCard({ flight }: FlightCardProps) {
  const { telemetry, status } = useTelemetry(flight.id);

  // Check if we have telemetry data (show data even if CORRUPTED or CLOSED)
  const hasData = telemetry && 
                  telemetry.data && 
                  Object.keys(telemetry.data).length > 0 &&
                  (telemetry.status === 'VALID' || telemetry.status === 'CORRUPTED' || telemetry.status === 'CLOSED');
  const hasError = status === 'ERROR' || status === 'CORRUPTED' || status === 'CLOSED';
  
  // Get error message from telemetry data if available, otherwise use default
  const errorMessage = telemetry?.errors && telemetry.errors.length > 0
    ? telemetry.errors.join(', ')
    : status === 'CLOSED' 
      ? 'Connection Closed' 
      : status === 'ERROR' 
        ? 'Connection Error' 
        : status === 'CORRUPTED' 
          ? 'Invalid Data' 
          : '-';

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
      {/* Header: Model and Flight Number */}
      <div className="mb-4 flex items-center justify-between">
        {/* Airplane icon - Left side */}
        <Plane className="w-8 h-8 text-white flex-shrink-0" />
        {/* Flight info - Right side */}
        <div className="flex flex-col">
          <div className="text-base font-bold text-white text-right">
            {flight.model} ({flight.flightNumber})
          </div>
          <div className="text-sm text-gray-300 mt-1 flex items-center justify-between w-full">
            <span>{flight.origin}</span>
            <span>→</span>
            <span>{flight.destination}</span>
          </div>
        </div>
      </div>

      {/* Telemetry Data - Vertical List */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">Altitude</div>
          <div className="text-sm font-semibold text-white">
            {hasData && telemetry.data.altitude !== undefined 
              ? `${formatNumber(telemetry.data.altitude)} m` 
              : '-'}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">Speed</div>
          <div className="text-sm font-semibold text-white">
            {hasData && telemetry.data.speed !== undefined 
              ? `${formatNumber(telemetry.data.speed)} m/s` 
              : '-'}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">Acceleration</div>
          <div className="text-sm font-semibold text-white">
            {hasData && telemetry.data.acceleration !== undefined 
              ? `${formatNumber(telemetry.data.acceleration)} m/s²` 
              : '-'}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">Thrust</div>
          <div className="text-sm font-semibold text-white">
            {hasData && telemetry.data.thrust !== undefined 
              ? `${formatNumber(telemetry.data.thrust)} N` 
              : '-'}
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">Temperature</div>
          <div className="text-sm font-semibold text-white">
            {hasData && telemetry.data.temperature !== undefined 
              ? `${formatNumber(telemetry.data.temperature)} °C` 
              : '-'}
          </div>
        </div>
      </div>

      {/* Footer Information */}
      <div className="border-t border-slate-700 pt-4 space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400">Last Updated At:</span>
          <span className="text-gray-300 font-mono">
            {telemetry?.timestamp ? formatTimestamp(telemetry.timestamp) : '-'}
          </span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400">Status:</span>
          <StatusBadge status={status} />
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400">Errors:</span>
          <span className={hasError ? 'text-red-400' : 'text-gray-300'}>
            {errorMessage}
          </span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400">Packet Number:</span>
          <span className="text-gray-300">
            {hasData && telemetry.packetNumber ? telemetry.packetNumber : '-'}
          </span>
        </div>
      </div>
    </div>
  );
}

