import React from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { TrendingUp, Wallet, PieChart, ArrowUpRight, DollarSign } from 'lucide-react';

interface OnboardingScreenProps {
  onLogin: () => void;
  onSignUp: () => void;
}

export function OnboardingScreen({ onLogin, onSignUp }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center justify-center px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full flex flex-col items-center text-center"
      >
        {/* Custom Illustration with Animation */}
        <div className="relative mb-8 w-full max-w-sm">
          <div className="relative h-64 flex items-center justify-center">
            {/* Background circles */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-48 h-48 rounded-full bg-[#0D7C7C]/10" />
            </motion.div>
            
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="w-36 h-36 rounded-full bg-[#0D7C7C]/20" />
            </motion.div>

            {/* Central icon */}
            <motion.div
              className="relative z-10 w-24 h-24 rounded-2xl bg-gradient-to-br from-[#0D7C7C] to-[#1ABC9C] flex items-center justify-center shadow-lg"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.6, delay: 0.4, type: 'spring' }}
            >
              <TrendingUp className="w-12 h-12 text-white" strokeWidth={2.5} />
            </motion.div>

            {/* Floating icons */}
            <motion.div
              className="absolute top-8 right-12 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{
                animation: 'float 3s ease-in-out infinite',
              }}
            >
              <Wallet className="w-7 h-7 text-[#0D7C7C]" />
            </motion.div>

            <motion.div
              className="absolute bottom-12 left-8 w-14 h-14 rounded-xl bg-white shadow-lg flex items-center justify-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              style={{
                animation: 'float 3s ease-in-out infinite 1s',
              }}
            >
              <PieChart className="w-7 h-7 text-[#0D7C7C]" />
            </motion.div>

            <motion.div
              className="absolute top-16 left-4 w-12 h-12 rounded-lg bg-white shadow-lg flex items-center justify-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              style={{
                animation: 'float 3s ease-in-out infinite 0.5s',
              }}
            >
              <DollarSign className="w-6 h-6 text-[#1ABC9C]" />
            </motion.div>

            <motion.div
              className="absolute bottom-8 right-8 w-12 h-12 rounded-lg bg-white shadow-lg flex items-center justify-center"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              style={{
                animation: 'float 3s ease-in-out infinite 1.5s',
              }}
            >
              <ArrowUpRight className="w-6 h-6 text-[#2ECC71]" />
            </motion.div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-gray-900 mb-3">
          Take Control of Your Money
        </h1>

        {/* Sub-text */}
        <p className="text-gray-600 mb-8 max-w-sm">
          Your Finances, Simplified. Effortlessly track spending and achieve financial goals.
        </p>

        {/* CTAs */}
        <div className="w-full flex flex-col gap-3">
          <Button
            onClick={onLogin}
            className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-12"
          >
            Log In
          </Button>
          <Button
            onClick={onSignUp}
            variant="outline"
            className="w-full border-2 border-[#0D7C7C] text-[#0D7C7C] hover:bg-[#0D7C7C]/5 rounded-xl h-12"
          >
            Sign Up
          </Button>
        </div>
      </motion.div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}
