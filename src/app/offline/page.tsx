'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  WifiOff, 
  RefreshCw, 
  Home, 
  Smartphone,
  Download,
  CheckCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function OfflinePage() {
  const [isOnline, setIsOnline] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    // Check initial status
    setIsOnline(navigator.onLine);

    // Listen for online/offline events
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    window.location.reload();
  };

  const handleGoHome = () => {
    window.location.href = '/app/dashboard';
  };

  if (isOnline) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="p-8 text-center shadow-xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-8 h-8 text-green-600" />
            </motion.div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Connection Restored!
            </h1>
            
            <p className="text-gray-600 mb-6">
              You're back online. Redirecting you now...
            </p>
            
            <Button onClick={handleGoHome} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Go to Dashboard
            </Button>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <Card className="p-8 text-center shadow-xl">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <WifiOff className="w-8 h-8 text-gray-600" />
          </motion.div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            You're Offline
          </h1>
          
          <p className="text-gray-600 mb-6">
            It looks like you've lost your internet connection. Don't worry, 
            some features are still available offline.
          </p>
          
          <div className="space-y-4 mb-6">
            <Button 
              onClick={handleRetry} 
              className="w-full"
              disabled={retryCount > 5}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {retryCount > 0 ? `Retry (${retryCount})` : 'Try Again'}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handleGoHome}
              className="w-full"
            >
              <Home className="w-4 h-4 mr-2" />
              Go to Dashboard
            </Button>
          </div>
          
          {/* Offline Features */}
          <div className="text-left bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <Smartphone className="w-4 h-4 mr-2" />
              Available Offline
            </h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                View cached sales data
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                Browse inventory (cached)
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                Create sales (sync when online)
              </li>
              <li className="flex items-center">
                <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                Record collections (sync when online)
              </li>
            </ul>
          </div>
          
          {/* PWA Install Prompt */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center text-blue-800 mb-2">
              <Download className="w-4 h-4 mr-2" />
              <span className="font-medium">Install LiquorPro</span>
            </div>
            <p className="text-sm text-blue-700 mb-3">
              Install our app for better offline experience and quick access.
            </p>
            <Button size="sm" variant="outline" className="w-full border-blue-300 text-blue-700 hover:bg-blue-100">
              Install App
            </Button>
          </div>
        </Card>
        
        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center"
        >
          <Card className="p-4">
            <h4 className="font-medium text-gray-900 mb-2">💡 Offline Tips</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Your work is automatically saved locally</li>
              <li>• Data will sync when connection returns</li>
              <li>• Critical features work without internet</li>
            </ul>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}