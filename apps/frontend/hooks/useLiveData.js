'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom hook for polling live data
 * @param {Function} fetchFn - Function to fetch data
 * @param {number} interval - Polling interval in ms (default: 1000)
 * @param {boolean} enabled - Whether polling is enabled
 */
export function useLiveData(fetchFn, interval = 1000, enabled = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const intervalRef = useRef(null);
  const isMountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    if (!enabled) return;

    try {
      const result = await fetchFn();
      if (isMountedRef.current) {
        setData(result);
        setError(null);
        setLoading(false);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err.message);
        setLoading(false);
      }
    }
  }, [fetchFn, enabled]);

  useEffect(() => {
    isMountedRef.current = true;

    // Initial fetch
    fetchData();

    // Setup polling
    if (enabled && interval > 0) {
      intervalRef.current = setInterval(fetchData, interval);
    }

    // Cleanup
    return () => {
      isMountedRef.current = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchData, interval, enabled]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}

/**
 * Hook for fetching data with manual refresh
 */
export function useManualFetch(fetchFn) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await fetchFn();
      setData(result);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [fetchFn]);

  return {
    data,
    loading,
    error,
    fetch,
  };
}

/**
 * Hook for session-specific live data
 */
export function useSessionData(sessionKey, fetchFn, interval = 1000) {
  const wrappedFetchFn = useCallback(async () => {
    if (!sessionKey) return null;
    return fetchFn(sessionKey);
  }, [sessionKey, fetchFn]);

  return useLiveData(wrappedFetchFn, interval, !!sessionKey);
}
