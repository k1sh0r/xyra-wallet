import React from 'react';
import TokenRow from './TokenRow';

const mockTokens = [
  {
    name: 'Bitcoin',
    symbol: 'BTC',
    amount: '0.423',
    value: '$16,240.50',
    change: 2.4,
    iconColor: 'bg-orange-500',
    logoUrl: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
  },
  {
    name: 'Ethereum',
    symbol: 'ETH',
    amount: '4.12',
    value: '$7,892.12',
    change: -1.2,
    iconColor: 'bg-purple-500',
    logoUrl: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
  },
  {
    name: 'Solana',
    symbol: 'SOL',
    amount: '145.5',
    value: '$430.18',
    change: 8.5,
    iconColor: 'bg-gradient-to-br from-green-400 to-purple-500',
    logoUrl: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
  },
  {
    name: 'Tether',
    symbol: 'USDT',
    amount: '1,240',
    value: '$1,240.00',
    change: 0.0,
    iconColor: 'bg-green-600',
    logoUrl: 'https://assets.coingecko.com/coins/images/325/large/Tether.png',
  },
];

export default function TokenList() {
  return (
    <div className="flex flex-col">
      {mockTokens.map((token) => (
        <TokenRow key={token.symbol} {...token} />
      ))}
    </div>
  );
}




