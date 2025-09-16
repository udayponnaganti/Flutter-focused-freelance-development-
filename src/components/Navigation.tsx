import React from 'react';
import { 
  Home, 
  Zap, 
  Users, 
  FileText, 
  BarChart3, 
  TrendingUp,
  Settings,
  Crown,
  Smartphone,
  Code
} from 'lucide-react';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection, onNavigate }) => {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'Flutter Estimator', icon: Smartphone },
    { id: 'portfolio', label: 'Flutter Portfolio', icon: Code },
    { id: 'clients', label: 'Client Manager', icon: Users },
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'market', label: 'Market Analyzer', icon: TrendingUp },
    { id: 'analytics', label: 'Premium Analytics', icon: BarChart3, premium: true },
  ];

  return (
    <nav className="bg-white shadow-sm border-r border-gray-200 w-64 min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
            <Zap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">FreelanceFlow</h1>
            <p className="text-sm text-gray-600">Time & Revenue Optimizer</p>
          </div>
        </div>

        <div className="space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-all hover:bg-gray-50 ${
                activeSection === item.id
                  ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                  : 'text-gray-700'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
              {item.premium && (
                <Crown className="h-4 w-4 text-yellow-500 ml-auto" />
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
            <div className="flex items-center space-x-2 mb-2">
              <Crown className="h-5 w-5 text-yellow-600" />
              <h3 className="font-semibold text-gray-900 text-sm">Go Premium</h3>
            </div>
            <p className="text-xs text-gray-600 mb-3">
              Unlock AI insights, advanced analytics, and automated workflows
            </p>
            <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 px-3 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all font-medium text-sm">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};