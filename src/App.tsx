import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { FlutterProjectEstimator } from './components/FlutterProjectEstimator';
import { FlutterPortfolio } from './components/FlutterPortfolio';
import { ClientManager } from './components/ClientManager';
import { InvoiceGenerator } from './components/InvoiceGenerator';
import { MarketAnalyzer } from './components/MarketAnalyzer';
import { PremiumAnalytics } from './components/PremiumAnalytics';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard onNavigate={setActiveSection} />;
      case 'projects':
        return <FlutterProjectEstimator />;
      case 'portfolio':
        return <FlutterPortfolio />;
      case 'clients':
        return <ClientManager />;
      case 'invoices':
        return <InvoiceGenerator />;
      case 'market':
        return <MarketAnalyzer />;
      case 'analytics':
        return <PremiumAnalytics />;
      default:
        return <Dashboard onNavigate={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Navigation 
        activeSection={activeSection}
        onNavigate={setActiveSection}
      />
      <main className="flex-1 p-8">
        {renderActiveSection()}
      </main>
    </div>
  );
}

export default App;