export type Trend = 'up' | 'down' | 'stable';

export interface CryptoCoin {
  id: string;
  name: string;
  symbol: string;
  price: number;
  priceChangePercentage24h: number;
  logoUrl: string;
  trend: Trend;
  previousPrice: number;
}

// Data structure from the CoinGecko API
export interface CoinGeckoMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
}