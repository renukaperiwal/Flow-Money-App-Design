import React from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { BottomNav } from './ui/BottomNav';
import { SpendingChart } from './SpendingChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { Transaction } from '../App';

interface ReportsScreenProps {
  transactions: Transaction[];
  onNavigate: (screen: any) => void;
}

export function ReportsScreen({ transactions, onNavigate }: ReportsScreenProps) {
  // Calculate monthly data
  const monthlyData = [
    { month: 'Jul', income: 3200, expenses: 2800 },
    { month: 'Aug', income: 3500, expenses: 3100 },
    { month: 'Sep', income: 3300, expenses: 2900 },
    { month: 'Oct', income: 3600, expenses: 3200 },
    { month: 'Nov', income: 3500, expenses: 636 },
  ];

  // Calculate category spending
  const categorySpending = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const categoryData = Object.entries(categorySpending)
    .map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      amount: parseFloat(value.toFixed(2)),
    }))
    .sort((a, b) => b.amount - a.amount);

  const totalIncome = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = Math.abs(
    transactions
      .filter(t => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const savingsRate = ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-5 py-3">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-gray-900">Reports</h2>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-5 space-y-4">
        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-3 gap-3"
        >
          <Card className="p-4 rounded-xl border-gray-200 bg-white">
            <p className="text-gray-600 mb-1">Savings Rate</p>
            <p className="text-[#2ECC71]">{savingsRate}%</p>
          </Card>
          <Card className="p-4 rounded-xl border-gray-200 bg-white">
            <p className="text-gray-600 mb-1">Avg Daily</p>
            <p className="text-gray-900">${(totalExpenses / 30).toFixed(2)}</p>
          </Card>
          <Card className="p-4 rounded-xl border-gray-200 bg-white">
            <p className="text-gray-600 mb-1">Net Income</p>
            <p className="text-[#0D7C7C]">${(totalIncome - totalExpenses).toFixed(2)}</p>
          </Card>
        </motion.div>

        {/* Monthly Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <h3 className="text-gray-900 mb-4">Income vs Expenses</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    padding: '8px 12px',
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="#2ECC71" 
                  strokeWidth={3}
                  dot={{ fill: '#2ECC71', r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="#E74C3C" 
                  strokeWidth={3}
                  dot={{ fill: '#E74C3C', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <h3 className="text-gray-900 mb-4">Spending by Category</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    padding: '8px 12px',
                  }}
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                />
                <Bar dataKey="amount" fill="#0D7C7C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Spending Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card className="p-5 rounded-2xl border-gray-200 bg-white">
            <h3 className="text-gray-900 mb-4">Category Distribution</h3>
            <SpendingChart transactions={transactions} />
          </Card>
        </motion.div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav activeTab="reports" onNavigate={onNavigate} />
    </div>
  );
}
