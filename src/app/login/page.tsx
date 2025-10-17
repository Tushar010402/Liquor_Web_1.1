'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Wine } from 'lucide-react';

export default function LoginRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    // Immediate redirect to the internal login page
    router.replace('/app/auth/login');
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <div className="text-center text-white">
        <div className="flex items-center justify-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center">
            <Wine className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold">LiquorPro</h1>
        </div>
        <div className="flex items-center justify-center space-x-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Redirecting to login...</span>
        </div>
      </div>
    </div>
  );
}