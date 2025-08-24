import React, { useState, useEffect } from 'react';
import { CryptoCoin, Trend, CoinGeckoMarketData } from './types';
import { fetchCryptoData } from './services/cryptoService';
import Header from './components/Header';
import CryptoTable from './components/CryptoTable';

const App: React.FC = () => {
  const [coins, setCoins] = useState<CryptoCoin[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const updateCoinData = async (isInitialLoad: boolean) => {
      const apiData = await fetchCryptoData();

      if (!apiData || apiData.length === 0) {
        if (isInitialLoad) {
          setLoading(false);
        }
        return;
      }

      setCoins(prevCoins => {
        const prevCoinsMap = new Map(prevCoins.map(coin => [coin.id, coin]));

        return apiData.map((newCoinData: CoinGeckoMarketData) => {
          const oldCoin = prevCoinsMap.get(newCoinData.id);
          const newPrice = newCoinData.current_price;
          const previousPrice = oldCoin ? oldCoin.price : newPrice;
          
          let trend: Trend = 'stable';
          if (newPrice > previousPrice) {
            trend = 'up';
          } else if (newPrice < previousPrice) {
            trend = 'down';
          }

          return {
            id: newCoinData.id,
            name: newCoinData.name,
            symbol: newCoinData.symbol.toUpperCase(),
            price: newPrice,
            priceChangePercentage24h: newCoinData.price_change_percentage_24h || 0,
            logoUrl: newCoinData.image,
            trend: trend,
            previousPrice: previousPrice,
          };
        });
      });

      if (isInitialLoad) {
        setLoading(false);
      }
    };

    updateCoinData(true); // Initial fetch

    const interval = setInterval(() => updateCoinData(false), 60000); // Fetch every 60 seconds

    return () => clearInterval(interval);
  }, []); // Empty dependency array ensures this runs only once.

  return (
    <div className="min-h-screen bg-black text-gray-200 antialiased">
      <div className="relative z-10 container mx-auto px-4 py-8">
        <Header />
        <main className="mt-8">
          {loading ? (
            <p className="text-center text-lg">A carregar dados das moedas...</p>
          ) : coins.length > 0 ? (
            <CryptoTable coins={coins} />
          ) : (
            <p className="text-center text-lg text-orange-500">Não foi possível carregar os dados das moedas. Verifique sua conexão ou tente novamente mais tarde.</p>
          )}
        </main>
         <footer className="text-center mt-12 text-gray-600 text-sm">
            <p>Feito por Venom com muito amor e carinho</p>
        </footer>
      </div>
    </div>
  );
};

export default App;