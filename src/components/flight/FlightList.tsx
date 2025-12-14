import { useFlights } from '../../hooks/useFlights';
import { FlightCard } from './FlightCard';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';

export function FlightList() {
  const { flights, loading, error, refetch } = useFlights();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <ErrorMessage message={error} onRetry={refetch} />
      </div>
    );
  }

  if (flights.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No flights available</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-4 text-white">
        FlightTelemetry System Test
      </h1>
      
      {/* Description */}
      <p className="text-center text-gray-300 mb-8">
        This system is running with telemetry interval of 5000 ms!
      </p>

      {/* Flight Cards Grid - 3 columns on large screens, 2 on medium, 1 on small */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((flight) => (
          <FlightCard key={flight.id} flight={flight} />
        ))}
      </div>
    </div>
  );
}

