'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Wine, 
  Eye, 
  EyeOff, 
  User, 
  Lock, 
  AlertCircle, 
  Loader2,
  ArrowLeft,
  Shield,
  Phone
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/auth-store';
import { useUIStore } from '@/store/app-store';
import { apiUtils } from '@/lib/api';

// Validation schema
const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { setUser, setError, error, clearError } = useAuthStore();
  const { addToast } = useUIStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  });

  // Clear errors when component mounts
  useEffect(() => {
    clearError();
    clearErrors();
  }, [clearError, clearErrors]);

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    clearError();

    try {
      const response = await apiUtils.auth.login(data);

      if (response.success && response.data) {
        setUser(response.data.user);
        
        addToast({
          type: 'success',
          message: `Welcome back, ${response.data.user.first_name || response.data.user.username}!`,
        });

        // Simple role-based redirection
        const role = response.data.user.role;
        const redirectPath = role === 'saas_admin' 
          ? '/app/admin' 
          : '/app/dashboard';
          
        router.push(redirectPath);
      } else {
        setError(response.error || 'Login failed');
        addToast({
          type: 'error',
          message: response.error || 'Login failed',
        });
      }
    } catch (err) {
      const errorMessage = 'Network error. Please check your connection.';
      setError(errorMessage);
      addToast({
        type: 'error',
        message: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5]
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Back to Marketing */}
        <Link 
          href="/"
          className="inline-flex items-center space-x-2 text-white/70 hover:text-white mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Login Card */}
        <motion.div
          className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl"
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              className="flex items-center justify-center space-x-3 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            >
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Wine className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                  <Shield className="w-3 h-3 text-white" />
                </div>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-3xl font-bold text-white mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Welcome Back
            </motion.h1>
            
            <motion.p 
              className="text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Sign in to access your LiquorPro dashboard
            </motion.p>
          </div>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6 flex items-center space-x-3"
            >
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <span className="text-red-300 text-sm">{error}</span>
            </motion.div>
          )}

          {/* Login Form */}
          {loginMethod === 'username' ? (
            <form onSubmit={usernameForm.handleSubmit(onUsernameSubmit)} className="space-y-6">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <motion.input
                    {...usernameForm.register('username')}
                    type="text"
                    id="username"
                    placeholder="Enter your username"
                    className={`block w-full pl-10 pr-3 py-3 border rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      usernameForm.formState.errors.username 
                        ? 'border-red-500/50 focus:ring-red-500' 
                        : 'border-white/10 hover:border-white/20'
                    }`}
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>
                {usernameForm.formState.errors.username && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-red-400 flex items-center space-x-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{usernameForm.formState.errors.username.message}</span>
                  </motion.p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <motion.input
                    {...usernameForm.register('password')}
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    placeholder="Enter your password"
                    className={`block w-full pl-10 pr-12 py-3 border rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      usernameForm.formState.errors.password 
                        ? 'border-red-500/50 focus:ring-red-500' 
                        : 'border-white/10 hover:border-white/20'
                    }`}
                    whileFocus={{ scale: 1.02 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {usernameForm.formState.errors.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-red-400 flex items-center space-x-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{usernameForm.formState.errors.password.message}</span>
                  </motion.p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                className={`w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-lg text-white font-semibold shadow-lg transition-all duration-200 ${
                  isLoading
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:shadow-xl active:scale-95'
                }`}
                whileHover={!isLoading ? { scale: 1.02 } : {}}
                whileTap={!isLoading ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>Sign In</span>
                  </>
                )}
              </motion.button>
            </form>
          ) : (
            <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="space-y-6">
              {/* Phone Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <motion.input
                    {...phoneForm.register('phone')}
                    type="tel"
                    id="phone"
                    placeholder="Enter your phone number"
                    className={`block w-full pl-10 pr-3 py-3 border rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                      phoneForm.formState.errors.phone 
                        ? 'border-red-500/50 focus:ring-red-500' 
                        : 'border-white/10 hover:border-white/20'
                    }`}
                    whileFocus={{ scale: 1.02 }}
                  />
                </div>
                {phoneForm.formState.errors.phone && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2 text-sm text-red-400 flex items-center space-x-1"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{phoneForm.formState.errors.phone.message}</span>
                  </motion.p>
                )}
              </div>

              {/* OTP Field - Only show after OTP is sent */}
              {otpSent && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ duration: 0.3 }}
                >
                  <label htmlFor="otp" className="block text-sm font-medium text-gray-300 mb-2">
                    Enter OTP
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <motion.input
                      {...phoneForm.register('otp')}
                      type="text"
                      id="otp"
                      placeholder="Enter 4-6 digit OTP"
                      className={`block w-full pl-10 pr-3 py-3 border rounded-lg bg-white/5 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 ${
                        phoneForm.formState.errors.otp 
                          ? 'border-red-500/50 focus:ring-red-500' 
                          : 'border-white/10 hover:border-white/20'
                      }`}
                      whileFocus={{ scale: 1.02 }}
                    />
                  </div>
                  {phoneForm.formState.errors.otp && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-sm text-red-400 flex items-center space-x-1"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{phoneForm.formState.errors.otp.message}</span>
                    </motion.p>
                  )}
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading || isOtpLoading}
                className={`w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-lg text-white font-semibold shadow-lg transition-all duration-200 ${
                  isLoading || isOtpLoading
                    ? 'bg-gray-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 hover:shadow-xl active:scale-95'
                }`}
                whileHover={!isLoading && !isOtpLoading ? { scale: 1.02 } : {}}
                whileTap={!isLoading && !isOtpLoading ? { scale: 0.98 } : {}}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : isOtpLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending OTP...</span>
                  </>
                ) : otpSent ? (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>Verify OTP</span>
                  </>
                ) : (
                  <>
                    <Phone className="w-5 h-5" />
                    <span>Send OTP</span>
                  </>
                )}
              </motion.button>

              {/* Resend OTP */}
              {otpSent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <button
                    type="button"
                    onClick={() => {
                      const phone = phoneForm.getValues('phone');
                      if (phone) sendOtp(phone);
                    }}
                    disabled={isOtpLoading}
                    className="text-purple-400 hover:text-purple-300 text-sm transition-colors"
                  >
                    Resend OTP
                  </button>
                </motion.div>
              )}
            </form>
          )}

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link 
                href="/app/auth/register" 
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Contact your admin
              </Link>
            </p>
            
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-gray-500">
                Protected by enterprise-grade security
              </p>
            </div>
          </div>
        </motion.div>

        {/* Demo Credentials */}
        {process.env.NODE_ENV === 'development' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 bg-blue-500/10 border border-blue-500/20 rounded-lg p-4"
          >
            <h3 className="text-blue-300 font-medium text-sm mb-2">Demo Credentials</h3>
            <div className="text-xs text-blue-200 space-y-1">
              <div>Demo User: <span className="font-mono">demouser / Password123!</span></div>
              <div>Manager: <span className="font-mono">manager2024 / [check with admin]</span></div>
              <div>Test User: <span className="font-mono">testuser2024 / [check with admin]</span></div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}