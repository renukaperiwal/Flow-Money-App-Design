import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { SignUpScreen } from './components/SignUpScreen';
import { Dashboard } from './components/Dashboard';
import { ProfileScreen } from './components/ProfileScreen';
import { TransactionsScreen } from './components/TransactionsScreen';
import { ReportsScreen } from './components/ReportsScreen';
import { BudgetsScreen } from './components/BudgetsScreen';

type Screen = 'splash' | 'onboarding' | 'login' | 'signup' | 'dashboard' | 'profile' | 'transactions' | 'reports' | 'budgets';

export interface Transaction {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    profilePicture: '',
    financialGoals: [] as string[]
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      category: 'groceries',
      amount: -127.43,
      description: 'Whole Foods Market',
      date: '2025-11-14',
    },
    {
      id: '2',
      category: 'transport',
      amount: -45.00,
      description: 'Uber Ride',
      date: '2025-11-13',
    },
    {
      id: '3',
      category: 'entertainment',
      amount: -29.99,
      description: 'Netflix Subscription',
      date: '2025-11-13',
    },
    {
      id: '4',
      category: 'income',
      amount: 3500.00,
      description: 'Monthly Salary',
      date: '2025-11-01',
    },
    {
      id: '5',
      category: 'dining',
      amount: -67.82,
      description: 'Restaurant Dinner',
      date: '2025-11-12',
    },
    {
      id: '6',
      category: 'shopping',
      amount: -156.99,
      description: 'Amazon Order',
      date: '2025-11-11',
    },
    {
      id: '7',
      category: 'utilities',
      amount: -89.50,
      description: 'Electricity Bill',
      date: '2025-11-10',
    },
    {
      id: '8',
      category: 'healthcare',
      amount: -120.00,
      description: 'Doctor Visit',
      date: '2025-11-09',
    },
  ]);

  useEffect(() => {
    // Show splash screen for 2 seconds
    const timer = setTimeout(() => {
      setCurrentScreen('onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Mock login
    setIsLoggedIn(true);
    setCurrentScreen('dashboard');
  };

  const handleSignUp = (name: string, email: string, password: string, goals: string[]) => {
    // Mock signup
    setUserData({ name, email, profilePicture: '', financialGoals: goals });
    setIsLoggedIn(true);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('onboarding');
  };

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction,
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return (
          <OnboardingScreen
            onLogin={() => setCurrentScreen('login')}
            onSignUp={() => setCurrentScreen('signup')}
          />
        );
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSignUp={() => setCurrentScreen('signup')}
            onBack={() => setCurrentScreen('onboarding')}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onSignUp={handleSignUp}
            onLogin={() => setCurrentScreen('login')}
            onBack={() => setCurrentScreen('onboarding')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            userData={userData}
            transactions={transactions}
            onNavigate={setCurrentScreen}
            onAddTransaction={handleAddTransaction}
          />
        );
      case 'transactions':
        return (
          <TransactionsScreen
            transactions={transactions}
            onNavigate={setCurrentScreen}
            onAddTransaction={handleAddTransaction}
          />
        );
      case 'reports':
        return (
          <ReportsScreen
            transactions={transactions}
            onNavigate={setCurrentScreen}
          />
        );
      case 'budgets':
        return (
          <BudgetsScreen
            transactions={transactions}
            onNavigate={setCurrentScreen}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            userData={userData}
            onNavigate={setCurrentScreen}
            onLogout={handleLogout}
            onUpdateUser={setUserData}
          />
        );
      default:
        return <SplashScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {renderScreen()}
    </div>
  );
}
