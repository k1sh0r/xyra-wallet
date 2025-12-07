import React from 'react';
import Header from '../components/Header';
import BalanceDisplay from '../components/BalanceDisplay';
import ActionButtons from '../components/ActionButtons';
import TabNavigation from '../components/TabNavigation';
import TokenList from '../components/TokenList';
import BottomNav from '../components/BottomNav';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-surface-0 text-text-1 pb-20">
      <Header />
      <BalanceDisplay />
      <ActionButtons />
      <TabNavigation />
      <TokenList />
      <BottomNav />
    </div>
  );
}

