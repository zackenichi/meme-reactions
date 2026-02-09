import { Breadcrumbs } from '@/components/ui/breadcrumb';
import { Skeleton } from '@/components/ui/skeleton';
import { HomeIcon } from 'lucide-react';

export default function Loading() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />
      <h1 className="text-4xl font-bold mt-6">Admin Dashboard</h1>
      <Skeleton className="h-10 w-1/5 pl-2 mt-4" />
      <Skeleton className="aspect-video w-full mt-5" />

      <Skeleton className="size-20 rounded-full bg-sky-950 text-shadow-white flex justify-center items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <HomeIcon />
      </Skeleton>
    </>
  );
}
