import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';

interface SignUpScreenProps {
  onSignUp: (name: string, email: string, password: string, goals: string[]) => void;
  onLogin: () => void;
  onBack: () => void;
}

export function SignUpScreen({ onSignUp, onLogin, onBack }: SignUpScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    if (!agreedToTerms) {
      alert('Please agree to the Terms & Privacy Policy');
      return;
    }
    if (selectedGoals.length === 0) {
      alert('Please select at least one financial goal');
      return;
    }
    onSignUp(name, email, password, selectedGoals);
  };

  const financialGoals = [
    { value: 'save-retirement', label: 'Save for retirement' },
    { value: 'build-emergency', label: 'Build emergency fund' },
    { value: 'reduce-debt', label: 'Reduce debt' },
    { value: 'save-home', label: 'Save for a home' },
    { value: 'track-spending', label: 'Track my spending' },
  ];

  const toggleGoal = (goalValue: string, goalLabel: string) => {
    setSelectedGoals(prev => {
      if (prev.includes(goalLabel)) {
        return prev.filter(g => g !== goalLabel);
      } else {
        return [...prev, goalLabel];
      }
    });
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col px-6 py-4 overflow-y-auto">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-700 hover:text-gray-900 mb-6 w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full mx-auto pb-8"
      >
        {/* Heading */}
        <h1 className="text-gray-900 mb-2 text-center">
          Create Your Account
        </h1>
        <p className="text-gray-600 mb-6 text-center">
          Start your journey to financial freedom
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-900">
              Full Name
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="Alex Johnson"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 rounded-xl border-gray-300 focus:border-[#0D7C7C] focus:ring-[#0D7C7C]"
              required
            />
          </div>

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

          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-gray-900">
              Confirm Password
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="h-11 rounded-xl border-gray-300 focus:border-[#0D7C7C] focus:ring-[#0D7C7C]"
              required
            />
          </div>

          {/* Financial Goals - Multi-select */}
          <div className="space-y-3 pt-2">
            <Label className="text-gray-900">
              What are your financial goals? (Select all that apply)
            </Label>
            <div className="space-y-3">
              {financialGoals.map((goal) => (
                <div key={goal.value} className="flex items-center space-x-3">
                  <Checkbox
                    id={goal.value}
                    checked={selectedGoals.includes(goal.label)}
                    onCheckedChange={() => toggleGoal(goal.value, goal.label)}
                    className="border-gray-300 data-[state=checked]:bg-[#0D7C7C] data-[state=checked]:border-[#0D7C7C]"
                  />
                  <Label
                    htmlFor={goal.value}
                    className="text-gray-700 cursor-pointer"
                  >
                    {goal.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start space-x-3 pt-2">
            <Checkbox
              id="terms"
              checked={agreedToTerms}
              onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
              className="border-gray-300 data-[state=checked]:bg-[#0D7C7C] data-[state=checked]:border-[#0D7C7C] mt-1"
            />
            <Label htmlFor="terms" className="text-gray-700 cursor-pointer leading-relaxed">
              I agree to the Terms & Privacy Policy
            </Label>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11 mt-6"
          >
            Sign Up
          </Button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-6 text-gray-600">
          Already have an account?{' '}
          <button
            onClick={onLogin}
            className="text-[#0D7C7C] hover:underline"
          >
            Log In
          </button>
        </p>
      </motion.div>
    </div>
  );
}
