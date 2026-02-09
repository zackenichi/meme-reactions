'use client';

import { useAuth } from '@/context/auth';
import PropertyForm from '@/components/property-form';
import { Property } from '@/types/property';
import {
  propertyDataSchema,
  propertySchema,
} from '@/validation/propertySchema';
import { SaveIcon } from 'lucide-react';
import z from 'zod';
import { updateProperty } from './actions';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import {
  deleteObject,
  ref,
  uploadBytesResumable,
  UploadTask,
} from 'firebase/storage';
import { storage } from '@/firebase/client';
import { savePropertyImages } from '../../actions';

// we do this because if we need to add more props later,
// we can do Property & { newProp: string }
type Props = Property;

export const EditPropertyForm = ({
  id,
  address1,
  address2,
  city,
  postcode,
  price,
  bedrooms,
  bathrooms,
  status,
  description,
  images = [],
}: Props) => {
  const auth = useAuth();
  const router = useRouter();

  const handleSubmit = async (data: z.input<typeof propertySchema>) => {
    const token = await auth?.currentUser?.getIdToken();

    if (!token) {
      console.error('User is not authenticated');
      return;
    }

    const { images: newImages, ...rest } = data;

    // keep propertyDataSchema to match the server action
    const validated = propertyDataSchema.parse(rest);

    const response = await updateProperty({ ...validated, id }, token);

    if (!!response?.error) {
      toast.error('Error!', { description: response.message });
      return;
    }

    const storageTasks: (UploadTask | Promise<void>)[] = [];
    const imagesToDelete = images.filter(
      (image) => !newImages.find((newImage) => image === newImage.url),
    );

    imagesToDelete.forEach((image) => {
      storageTasks.push(deleteObject(ref(storage, image)));
    });

    const paths: string[] = [];

    newImages.forEach((image, index) => {
      if (image.file) {
        const path = `properties/${id}/${Date.now()}-${index}-${
          image.file.name
        }`;
        paths.push(path);
        const storageRef = ref(storage, path);
        storageTasks.push(uploadBytesResumable(storageRef, image.file));
      } else {
        paths.push(image.url);
      }
    });

    await Promise.all(storageTasks);
    await savePropertyImages({ propertyId: id, images: paths }, token);

    toast.success('Success!', {
      description: 'Property updated',
    });

    router.push('/admin-dashboard');
  };

  return (
    <div>
      <PropertyForm
        handleSubmit={handleSubmit}
        submitButtonLabel={
          <>
            <SaveIcon /> Save Property
          </>
        }
        defaultValues={{
          address1,
          address2,
          city,
          postcode,
          price,
          bedrooms,
          bathrooms,
          status,
          description,
          images: images.map((image) => {
            return {
              id: image,
              url: image,
            };
          }),
        }}
      />
    </div>
  );
};
