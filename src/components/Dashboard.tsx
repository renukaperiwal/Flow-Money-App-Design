import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, User } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { BottomNav } from './ui/BottomNav';
import { AddTransactionModal } from './AddTransactionModal';
import { SpendingChart } from './SpendingChart';
import { RecentTransactions } from './RecentTransactions';
import type { Transaction } from '../App';

interface DashboardProps {
  userData: {
    name: string;
    email: string;
  };
  transactions: Transaction[];
  onNavigate: (screen: any) => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export function Dashboard({ userData, transactions, onNavigate, onAddTransaction }: DashboardProps) {
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);

  const balance = 8547.23;
  const income = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    onAddTransaction(transaction);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h2 className="text-gray-900">Flow Money</h2>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsAddTransactionOpen(true)}
              className="bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-9 px-3 gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add</span>
            </Button>
            <button
              onClick={() => onNavigate('profile')}
              className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-5 space-y-4">
        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <div className="space-y-4">
              <div>
                <p className="text-gray-600 mb-1">Available Balance</p>
                <h1 className="text-gray-900">
                  ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h1>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-gray-600 mb-1">Income</p>
                  <p className="text-[#2ECC71]">
                    ${income.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Expenses</p>
                  <p className="text-[#E74C3C]" style={{ fontWeight: '600' }}>
                    ${expenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Spending Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <h3 className="text-gray-900 mb-4">Spending Breakdown</h3>
            <SpendingChart transactions={transactions} />
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <h3 className="text-gray-900 mb-4">Recent Activity</h3>
            <RecentTransactions transactions={transactions.slice(0, 5)} />
          </Card>
        </motion.div>
      </div>

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isAddTransactionOpen}
        onClose={() => setIsAddTransactionOpen(false)}
        onAdd={handleAddTransaction}
      />

      {/* Bottom Navigation */}
      <BottomNav activeTab="home" onNavigate={onNavigate} />
    </div>
  );
}
