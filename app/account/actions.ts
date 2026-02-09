'use server';

import { auth, firestore } from '@/firebase/server';
import { cookies } from 'next/headers';

export const deleteUserFavorites = async () => {
  const cookieStore = await cookies();

  const token = cookieStore.get('firebaseAuthToken')?.value;

  if (!token) {
    return;
  }

  try {
    const decodedToken = await auth.verifyIdToken(token);

    await firestore.collection('favourites').doc(decodedToken.uid).delete();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (e: any) {
    console.error('Error deleting user favorites:', e);
  }
};
