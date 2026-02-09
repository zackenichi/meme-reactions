'use client';

import PropertyForm from '@/components/property-form';
import { useAuth } from '@/context/auth';
import {
  propertyDataSchema,
  propertySchema,
} from '@/validation/propertySchema';
import { PlusCircleIcon } from 'lucide-react';
import { z } from 'zod';
import { createProperty } from './action';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { ref, uploadBytesResumable, UploadTask } from 'firebase/storage';
import { storage } from '@/firebase/client';
import { savePropertyImages } from '../actions';

export default function NewPropertyForm() {
  const auth = useAuth();
  const router = useRouter();

  const handleSubmit = async (data: z.input<typeof propertySchema>) => {
    const token = await auth?.currentUser?.getIdToken();

    if (!token) {
      console.error('User is not authenticated');
      return;
    }

    const { images, ...rest } = data;

    // console.log({ images });

    // Parse and coerce types
    const validated = propertyDataSchema.parse(rest);

    const response = await createProperty(validated, token);

    if (!!response.error || !response.propertyId) {
      toast.error('Error!', { description: response.message });
      return;
    }

    const uploadTasks: UploadTask[] = [];
    const paths: string[] = [];

    images.forEach((image, index) => {
      if (image.file) {
        const path = `properties/${
          response.propertyId
        }/${Date.now()}-${index}-${image.file.name}`;
        paths.push(path);
        const storageRef = ref(storage, path);
        uploadTasks.push(uploadBytesResumable(storageRef, image.file));
      }
    });

    await Promise.all(uploadTasks);
    await savePropertyImages(
      { propertyId: response.propertyId, images: paths },
      token,
    );

    toast.success('Success!', {
      description: 'Property created',
    });

    router.push('/admin-dashboard');
  };

  return (
    <div>
      <PropertyForm
        handleSubmit={handleSubmit}
        submitButtonLabel={
          <>
            <PlusCircleIcon /> Create Property
          </>
        }
      />
    </div>
  );
}
