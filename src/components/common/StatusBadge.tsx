import { ConnectionStatus } from '../../types/flight';
import { getStatusTextColor } from '../../utils/statusColors';

interface StatusBadgeProps {
  status: ConnectionStatus;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const textColor = getStatusTextColor(status);

  return (
    <span
      className={`text-xs font-medium ${textColor} ${className}`}
    >
      {status}
    </span>
  );
}

