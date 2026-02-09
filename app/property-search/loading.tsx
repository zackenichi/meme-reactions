import { Skeleton } from '@/components/ui/skeleton';
import { HomeIcon } from 'lucide-react';

export default function Loading() {
  return (
    <>
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold p-5">Property Search</h1>
      </div>
      <Skeleton className="size-20 rounded-full bg-sky-950 text-shadow-white flex justify-center items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <HomeIcon />
      </Skeleton>
    </>
  );
}
