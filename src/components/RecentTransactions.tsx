import React from 'react';
import { ShoppingCart, Car, Film, DollarSign, Coffee, Zap, Heart, Package } from 'lucide-react';

interface Transaction {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const getCategoryIcon = (category: string) => {
    const iconClass = "w-5 h-5";
    switch (category) {
      case 'groceries':
        return <ShoppingCart className={iconClass} />;
      case 'transport':
        return <Car className={iconClass} />;
      case 'entertainment':
        return <Film className={iconClass} />;
      case 'income':
        return <DollarSign className={iconClass} />;
      case 'dining':
        return <Coffee className={iconClass} />;
      case 'utilities':
        return <Zap className={iconClass} />;
      case 'healthcare':
        return <Heart className={iconClass} />;
      case 'shopping':
        return <Package className={iconClass} />;
      default:
        return <DollarSign className={iconClass} />;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="py-8 text-center text-gray-500">
        No transactions yet
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => {
        const isPositive = transaction.amount > 0;
        return (
          <div
            key={transaction.id}
            className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-[#0D7C7C]">
                {getCategoryIcon(transaction.category)}
              </div>
              <div>
                <p className="text-gray-900">
                  {transaction.description}
                </p>
                <p className="text-gray-600">
                  {formatDate(transaction.date)}
                </p>
              </div>
            </div>
            <div 
              className={isPositive ? 'text-[#2ECC71]' : 'text-[#E74C3C]'}
              style={{ fontWeight: isPositive ? 'normal' : '600' }}
            >
              {isPositive ? '+' : '-'}
              ${Math.abs(transaction.amount).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
