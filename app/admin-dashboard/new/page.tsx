import { Breadcrumbs } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NewPropertyForm from './new-property-form';

export default function NewProperty() {
  const items = [
    { label: 'Dashboard', href: '/admin-dashboard' },
    { label: 'New Property' },
  ];

  return (
    <div>
      <Breadcrumbs items={items} />
      <Card className="mt-5">
        <CardHeader>
          <CardTitle className="text-3xl">New Property </CardTitle>
          <CardContent className="p-0 mt-4">
            <NewPropertyForm />
          </CardContent>
        </CardHeader>
      </Card>
    </div>
  );
}
