import { Breadcrumbs } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { HomeIcon } from 'lucide-react';

export default function Loading() {
  return (
    <>
      <Breadcrumbs
        items={[
          { href: '/admin-dashboard', label: 'Dashboard' },
          { label: 'Edit Property' },
        ]}
      />
      <Skeleton className="size-20 rounded-full bg-sky-950 text-shadow-white flex justify-center items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <HomeIcon />
      </Skeleton>
      <Card className="mt-5">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Edit Property </CardTitle>
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-80 w-full" />
        </CardContent>
      </Card>
    </>
  );
}
