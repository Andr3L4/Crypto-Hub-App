import { CoinGeckoMarketData } from '../types';

const MEME_COIN_IDS = [
  'dogecoin',
  'shiba-inu',
  'pepe',
  'dogwifhat',
  'bonk',
  'floki',
  'book-of-meme',
  'mog-coin',
  'maga',
  'gamestop',
  'turbo',
  'memecoin',
];

const API_URL = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${MEME_COIN_IDS.join(',')}`;

/**
 * Fetches the latest market data for meme coins from the CoinGecko API.
 * @returns A promise that resolves to an array of coin market data.
 */
export const fetchCryptoData = async (): Promise<CoinGeckoMarketData[]> => {
  try {
    const response = await fetch(API_URL, {
      cache: 'no-cache', // Prevent browser from serving cached results
    });
    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      return [];
    }
    const data: CoinGeckoMarketData[] = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch crypto data from API:", error);
    return []; // Return an empty array on network error to prevent crashes.
  }
};