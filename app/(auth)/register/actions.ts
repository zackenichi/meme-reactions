'use server';

import { auth } from '@/firebase/server';
import { registerUserSchema } from '@/validation/registerUser';

export const registerUser = async (data: {
  email: string;
  name: string;
  password: string;
  passwordConfirm: string;
}) => {
  const validation = registerUserSchema.safeParse(data);

  if (!validation.success) {
    return {
      error: true,
      message: validation.error.issues[0]?.message ?? 'An error occured',
    };
  }

  try {
    await auth.createUser({
      displayName: data.name,
      email: data.email,
      password: data.password,
    });
    return { error: false };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Error registering user:', error);
    if (error?.code === 'auth/email-already-exists') {
      return {
        error: true,
        message: 'Email already exists',
      };
    }
    return {
      error: true,
      message: error.message ?? 'Could not register user',
    };
  }
};
