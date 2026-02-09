'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { useAuth } from '../context/auth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function ContinueWithGoogle() {
  const router = useRouter();
  const auth = useAuth();
  const [loading, setLoading] = useState(false);

  return (
    <Button
      variant="outline"
      onClick={async () => {
        if (loading) return;
        setLoading(true);
        try {
          await auth?.loginWithGoogle();
          router.refresh();
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (e: any) {
          if (e?.code === 'auth/popup-closed-by-user') {
            return;
          }
          console.error('Google login failed:', e);
          toast.error('Error!', {
            description: 'Google sign-in failed. Please try again.',
          });
        } finally {
          setLoading(false);
        }
      }}
      className="w-full"
      disabled={loading}
    >
      {loading ? 'Signing in...' : 'Continue with Google'}
    </Button>
  );
}
