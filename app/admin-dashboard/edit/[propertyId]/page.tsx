import { Breadcrumbs } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPropertyById } from '@/data/properties';
import { EditPropertyForm } from './edit-property-form';
import { Property } from '@/types/property';
import DeletePropertytButton from './delete-property-button';

export default async function EditPropertyPage({
  params,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params: Promise<any>;
}) {
  const paramsValue = await params;

  const property: Property = await getPropertyById(paramsValue.propertyId);

  // console.log({ property });

  return (
    <div>
      <Breadcrumbs
        items={[
          { href: '/admin-dashboard', label: 'Dashboard' },
          { label: 'Edit Property' },
        ]}
      />
      <Card className="mt-5">
        <CardHeader>
          <CardTitle className="text-3xl font-bold flex justify-between">
            Edit Property{' '}
            <DeletePropertytButton
              propertyId={property.id}
              images={property.images || []}
            />
          </CardTitle>
          <CardContent className="p-0 mt-4">
            <EditPropertyForm {...property} />
          </CardContent>
        </CardHeader>
      </Card>
    </div>
  );
}
