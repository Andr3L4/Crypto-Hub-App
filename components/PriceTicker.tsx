
import React, { useState, useEffect } from 'react';

type FlashState = 'up' | 'down' | 'none';

interface PriceTickerProps {
  price: number;
  previousPrice: number;
  formatter: (price: number) => string;
}

const PriceTicker: React.FC<PriceTickerProps> = ({ price, previousPrice, formatter }) => {
  const [flash, setFlash] = useState<FlashState>('none');

  useEffect(() => {
    if (previousPrice !== 0) {
      if (price > previousPrice) {
        setFlash('up');
      } else if (price < previousPrice) {
        setFlash('down');
      }
    }
    
    const timer = setTimeout(() => {
      setFlash('none');
    }, 400);

    return () => clearTimeout(timer);
  }, [price, previousPrice]);

  const flashClass =
    flash === 'up'
      ? 'bg-green-500/20 text-green-400'
      : flash === 'down'
      ? 'bg-red-500/20 text-red-400'
      : 'text-white';

  return (
    <span className={`px-2 py-1 rounded-md transition-all duration-300 font-mono tracking-wider ${flashClass}`}>
      {formatter(price)}
    </span>
  );
};

export default PriceTicker;
