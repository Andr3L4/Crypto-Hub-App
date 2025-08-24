import React from 'react';
import { CryptoCoin } from '../types';
import PriceTicker from './PriceTicker';
import { ArrowUpIcon } from './icons/ArrowUpIcon';
import { ArrowDownIcon } from './icons/ArrowDownIcon';
import { MinusIcon } from './icons/MinusIcon';

interface CryptoRowProps {
  coin: CryptoCoin;
  index: number;
}

const CryptoRow: React.FC<CryptoRowProps> = ({ coin, index }) => {
  const isPositive = coin.priceChangePercentage24h >= 0;

  const formatPrice = (price: number) => {
    if (price < 0.001) {
        return `$${price.toPrecision(2)}`;
    }
    return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}`;
  }

  return (
    <tr className="hover:bg-gray-900 transition-colors duration-200">
      <td className="p-4 text-gray-500">{index}</td>
      <td className="p-4">
        <div className="flex items-center gap-4">
          <img
            src={coin.logoUrl}
            alt={`${coin.name} logo`}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <div className="font-semibold text-white">{coin.name}</div>
            <div className="text-sm text-gray-400 uppercase">{coin.symbol}</div>
          </div>
        </div>
      </td>
      <td className="p-4">
        <PriceTicker 
            price={coin.price} 
            previousPrice={coin.previousPrice} 
            formatter={formatPrice} 
        />
      </td>
      <td className={`p-4 font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {coin.priceChangePercentage24h.toFixed(2)}%
      </td>
      <td className="p-4">
        <div className="flex items-center justify-center">
          {coin.trend === 'up' && <ArrowUpIcon className="w-5 h-5 text-green-400" />}
          {coin.trend === 'down' && <ArrowDownIcon className="w-5 h-5 text-red-400" />}
          {coin.trend === 'stable' && <MinusIcon className="w-5 h-5 text-gray-500" />}
        </div>
      </td>
    </tr>
  );
};

export default React.memo(CryptoRow);