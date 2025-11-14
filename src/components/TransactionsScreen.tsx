import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { BottomNav } from './ui/BottomNav';
import { AddTransactionModal } from './AddTransactionModal';
import { RecentTransactions } from './RecentTransactions';
import type { Transaction } from '../App';

interface TransactionsScreenProps {
  transactions: Transaction[];
  onNavigate: (screen: any) => void;
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export function TransactionsScreen({ transactions, onNavigate, onAddTransaction }: TransactionsScreenProps) {
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter(t =>
    t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    onAddTransaction(transaction);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-3">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-900">Transactions</h2>
            <Button
              onClick={() => setIsAddTransactionOpen(true)}
              className="bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-9 px-3 gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </Button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 pl-10 pr-10 rounded-xl border-gray-300"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2">
              <Filter className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">All Transactions</h3>
              <span className="text-gray-600">
                {filteredTransactions.length} total
              </span>
            </div>
            <RecentTransactions transactions={filteredTransactions} />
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
      <BottomNav activeTab="transactions" onNavigate={onNavigate} />
    </div>
  );
}
