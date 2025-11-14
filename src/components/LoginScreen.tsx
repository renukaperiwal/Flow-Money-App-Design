import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onSignUp: () => void;
  onBack: () => void;
}

export function LoginScreen({ onLogin, onSignUp, onBack }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col px-6 py-4">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-8 w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full mx-auto flex-1 flex flex-col justify-center"
      >
        {/* Heading */}
        <h1 className="text-gray-900 mb-2 text-center">
          Welcome Back
        </h1>
        <p className="text-gray-600 mb-8 text-center">
          Sign in to continue to Flow Money
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-900">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-xl border-gray-300 focus:border-[#0D7C7C] focus:ring-[#0D7C7C]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-900">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-xl border-gray-300 focus:border-[#0D7C7C] focus:ring-[#0D7C7C]"
              required
            />
          </div>

          <button
            type="button"
            className="text-[#0D7C7C] hover:underline"
          >
            Forgot Password?
          </button>

          <Button
            type="submit"
            className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11 mt-6"
          >
            Log In
          </Button>
        </form>

        {/* Sign Up Link */}
        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{' '}
          <button
            onClick={onSignUp}
            className="text-[#0D7C7C] hover:underline"
          >
            Sign Up
          </button>
        </p>
      </motion.div>
    </div>
  );
}
