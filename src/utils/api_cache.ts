import { getData, setData } from '@/services/storage';
import { JSON_parse, JSON_stringify } from './converters';

const CACHE_PREFIX = 'CACHE_';
const CACHE_DEFAULT_TTL = 10 * 60 * 1000;

interface ICache {
  data: string;
  expiry: number;
}

const getCacheKey = (url: string) => `${CACHE_PREFIX}${url}`;

const writeCache = async (
  url: string,
  data: unknown,
  ttl: number = CACHE_DEFAULT_TTL,
) => {
  const cacheData = {
    data,
    expiry: Date.now() + ttl,
  };
  await setData(getCacheKey(url), JSON_stringify(cacheData));
};

const readCache = async (url: string) => {
  const rawCache = await getData(getCacheKey(url));
  if (!rawCache) return null;

  const parsedCache = JSON_parse(rawCache) as ICache;
  if (!parsedCache) return null;

  const now = Date.now();
  if (parsedCache.expiry && parsedCache.expiry < now) return null;

  return parsedCache.data;
};

const clearCache = async (url: string) => await setData(getCacheKey(url), '');

export { clearCache, readCache, writeCache };
