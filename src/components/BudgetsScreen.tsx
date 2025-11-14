import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, TrendingUp, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { BottomNav } from './ui/BottomNav';
import { Progress } from './ui/progress';
import { AddBudgetModal } from './AddBudgetModal';
import type { Transaction } from '../App';

interface BudgetsScreenProps {
  transactions: Transaction[];
  onNavigate: (screen: any) => void;
}

interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  color: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  groceries: '#0D7C7C',
  dining: '#E74C3C',
  transport: '#3498DB',
  entertainment: '#9B59B6',
  shopping: '#F39C12',
  utilities: '#1ABC9C',
  healthcare: '#E67E22',
  other: '#34495E',
};

export function BudgetsScreen({ transactions, onNavigate }: BudgetsScreenProps) {
  const [isAddBudgetOpen, setIsAddBudgetOpen] = useState(false);
  
  // Calculate spending by category
  const categorySpending = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const [budgets, setBudgets] = useState<Budget[]>([
    { id: '1', category: 'groceries', limit: 500, spent: categorySpending.groceries || 0, color: CATEGORY_COLORS.groceries },
    { id: '2', category: 'dining', limit: 300, spent: categorySpending.dining || 0, color: CATEGORY_COLORS.dining },
    { id: '3', category: 'transport', limit: 200, spent: categorySpending.transport || 0, color: CATEGORY_COLORS.transport },
    { id: '4', category: 'entertainment', limit: 150, spent: categorySpending.entertainment || 0, color: CATEGORY_COLORS.entertainment },
    { id: '5', category: 'shopping', limit: 400, spent: categorySpending.shopping || 0, color: CATEGORY_COLORS.shopping },
    { id: '6', category: 'utilities', limit: 250, spent: categorySpending.utilities || 0, color: CATEGORY_COLORS.utilities },
  ]);

  const handleAddBudget = (newBudget: { category: string; limit: number }) => {
    // Check if budget already exists for this category
    const existingBudgetIndex = budgets.findIndex(b => b.category === newBudget.category);
    
    if (existingBudgetIndex !== -1) {
      // Update existing budget
      const updatedBudgets = [...budgets];
      updatedBudgets[existingBudgetIndex] = {
        ...updatedBudgets[existingBudgetIndex],
        limit: newBudget.limit,
      };
      setBudgets(updatedBudgets);
    } else {
      // Add new budget
      const budget: Budget = {
        id: Date.now().toString(),
        category: newBudget.category,
        limit: newBudget.limit,
        spent: categorySpending[newBudget.category] || 0,
        color: CATEGORY_COLORS[newBudget.category] || '#34495E',
      };
      setBudgets([...budgets, budget]);
    }
  };

  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const overallProgress = (totalSpent / totalBudget) * 100;

  const formatCategoryName = (category: string) => {
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-3">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900">Budgets</h2>
            <Button
              onClick={() => setIsAddBudgetOpen(true)}
              className="bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-9 px-3 gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Budget</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-5 space-y-4">
        {/* Overall Budget Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-gray-900 mb-1">Overall Budget</h3>
                <p className="text-gray-600">
                  ${totalSpent.toFixed(2)} of ${totalBudget.toFixed(2)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-900">{overallProgress.toFixed(0)}%</p>
                <p className="text-gray-600">used</p>
              </div>
            </div>
            <Progress value={overallProgress} className="h-3" />
            <div className="flex items-center justify-between mt-3">
              <span className="text-gray-600">Remaining</span>
              <span className="text-[#2ECC71]">
                ${(totalBudget - totalSpent).toFixed(2)}
              </span>
            </div>
          </Card>
        </motion.div>

        {/* Individual Budgets */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="space-y-3"
        >
          {budgets.map((budget, index) => {
            const progress = (budget.spent / budget.limit) * 100;
            const isOverBudget = progress > 100;
            const isNearLimit = progress > 80 && progress <= 100;

            return (
              <motion.div
                key={budget.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="p-4 rounded-xl border-gray-200 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: budget.color }}
                      />
                      <h4 className="text-gray-900">{formatCategoryName(budget.category)}</h4>
                      {isOverBudget && (
                        <AlertCircle className="w-4 h-4 text-[#E74C3C]" />
                      )}
                      {isNearLimit && !isOverBudget && (
                        <TrendingUp className="w-4 h-4 text-[#F39C12]" />
                      )}
                    </div>
                    <span className={isOverBudget ? 'text-[#E74C3C]' : 'text-gray-900'}>
                      {progress.toFixed(0)}%
                    </span>
                  </div>

                  <Progress 
                    value={Math.min(progress, 100)} 
                    className="h-2 mb-2"
                    style={{ 
                      '--progress-background': isOverBudget ? '#E74C3C' : 
                        isNearLimit ? '#F39C12' : budget.color 
                    } as any}
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                      ${budget.spent.toFixed(2)} / ${budget.limit.toFixed(2)}
                    </span>
                    <span className={isOverBudget ? 'text-[#E74C3C]' : 'text-[#2ECC71]'} style={{ fontWeight: isOverBudget ? '600' : 'normal' }}>
                      {isOverBudget ? '+' : ''}${Math.abs(budget.spent - budget.limit).toFixed(2)}
                    </span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Budget Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="p-4 rounded-xl border-gray-200 bg-[#0D7C7C]/5">
            <div className="flex gap-3">
              <TrendingUp className="w-5 h-5 text-[#0D7C7C] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-gray-900 mb-1">Budget Tip</h4>
                <p className="text-gray-600">
                  You're doing well! Keep tracking your expenses to stay within your budget limits.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Add Budget Modal */}
      <AddBudgetModal
        isOpen={isAddBudgetOpen}
        onClose={() => setIsAddBudgetOpen(false)}
        onAdd={handleAddBudget}
      />

      {/* Bottom Navigation */}
      <BottomNav activeTab="budgets" onNavigate={onNavigate} />
    </div>
  );
}
