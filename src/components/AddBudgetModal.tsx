import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface AddBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (budget: {
    category: string;
    limit: number;
  }) => void;
}

export function AddBudgetModal({ isOpen, onClose, onAdd }: AddBudgetModalProps) {
  const [category, setCategory] = useState('groceries');
  const [limit, setLimit] = useState('');

  const categories = [
    { value: 'groceries', label: 'Groceries' },
    { value: 'dining', label: 'Dining' },
    { value: 'transport', label: 'Transport' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'other', label: 'Other' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numLimit = parseFloat(limit);
    if (isNaN(numLimit) || numLimit <= 0) {
      alert('Please enter a valid budget amount');
      return;
    }

    onAdd({
      category,
      limit: numLimit,
    });

    // Reset form
    setCategory('groceries');
    setLimit('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-gray-900">Add New Budget</DialogTitle>
          <DialogDescription className="text-gray-600">
            Set a spending limit for a category.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="category" className="text-gray-900">
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-11 rounded-xl border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="limit" className="text-gray-900">
              Monthly Budget Limit
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                $
              </span>
              <Input
                id="limit"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                className="h-11 rounded-xl border-gray-300 focus:border-[#0D7C7C] focus:ring-[#0D7C7C] pl-8"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#0D7C7C] hover:bg-[#0A6060] text-white rounded-xl h-11"
          >
            Create Budget
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
