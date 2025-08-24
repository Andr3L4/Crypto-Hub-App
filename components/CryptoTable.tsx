import React from 'react';
import { CryptoCoin } from '../types';
import CryptoRow from './CryptoRow';

interface CryptoTableProps {
  coins: CryptoCoin[];
}

const CryptoTable: React.FC<CryptoTableProps> = ({ coins }) => {
  const headers = ['#', 'Moeda', 'Preço', 'Variação 24h', 'Tendência'];

  return (
    <div className="bg-[#111111] backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-gray-800">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-gray-800 text-gray-500 uppercase text-xs tracking-wider">
            <tr>
              {headers.map((header) => (
                <th key={header} className="p-4 font-medium">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {coins.map((coin, index) => (
              <CryptoRow key={coin.id} coin={coin} index={index + 1} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoTable;