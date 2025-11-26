const cache = new Map();

export function getCachedImage(query) {
  return cache.get(query);
}

export function setCachedImage(query, url) {
  cache.set(query, url);
}
