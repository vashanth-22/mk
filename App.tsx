import React, { useState, useCallback } from 'react';
import LoginPage from './components/LoginPage';
import GatewayPage from './components/GatewayPage';
import AccountSelectionPage from './components/AccountSelectionPage';
import type { BankAccount } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userPan, setUserPan] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null);

  const handleLogin = useCallback((pan: string) => {
    setUserPan(pan);
    setIsLoggedIn(true);
  }, []);

  const handleAccountSelect = useCallback((account: BankAccount) => {
    setSelectedAccount(account);
  }, []);

  const handleLogout = useCallback(() => {
    setUserPan('');
    setSelectedAccount(null);
    setIsLoggedIn(false);
  }, []);

  const renderContent = () => {
    if (!isLoggedIn) {
      return <LoginPage onLogin={handleLogin} />;
    }
    if (!selectedAccount) {
      return <AccountSelectionPage userPan={userPan} onAccountSelect={handleAccountSelect} onLogout={handleLogout} />;
    }
    return <GatewayPage userPan={userPan} account={selectedAccount} onLogout={handleLogout} />;
  };

  return (
    <div className="min-h-screen font-sans">
      {renderContent()}
    </div>
  );
};

export default App;
