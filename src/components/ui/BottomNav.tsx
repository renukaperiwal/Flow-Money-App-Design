import { Home, Receipt, PieChart, Wallet, User } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'home' | 'transactions' | 'reports' | 'budgets' | 'profile';
  onNavigate: (screen: string) => void;
}

export function BottomNav({ activeTab, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, screen: 'dashboard' },
    { id: 'transactions', label: 'Transactions', icon: Receipt, screen: 'transactions' },
    { id: 'reports', label: 'Reports', icon: PieChart, screen: 'reports' },
    { id: 'budgets', label: 'Budgets', icon: Wallet, screen: 'budgets' },
    { id: 'profile', label: 'Profile', icon: User, screen: 'profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-inset-bottom">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.screen)}
                className="flex flex-col items-center gap-1 py-2 rounded-xl transition-colors hover:bg-gray-50"
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-[#0D7C7C]' : 'text-gray-600'
                  }`}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-[#0D7C7C]' : 'text-gray-600'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
