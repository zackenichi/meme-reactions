import { PropertyStatus } from '@/types/propertyStatus';
import { Badge } from './ui/badge';

const statusLabel = {
  'for-sale': 'For Sale',
  withdrawn: 'Withdrawn',
  draft: 'Draft',
  sold: 'Sold',
};

const variant: {
  [key in PropertyStatus]:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'outline'
    | 'success'
    | 'primary';
} = {
  'for-sale': 'primary',
  withdrawn: 'destructive',
  draft: 'secondary',
  sold: 'success',
};

export default function PropertyStatusBadge({
  status,
  className,
}: {
  status: PropertyStatus;
  className?: string;
}) {
  const label = statusLabel[status];

  return (
    <Badge variant={variant[status]} className={className}>
      {label}
    </Badge>
  );
}
