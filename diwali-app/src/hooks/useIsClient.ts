import { useEffect, useState } from 'react';

/**
 * Hook to safely determine if code is running on the client side
 * Prevents hydration mismatches by ensuring server and client render the same initially
 */
export function useIsClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}

/**
 * Hook to safely check if we're in development mode
 * Prevents hydration mismatches by checking client-side only
 */
export function useIsDevelopment() {
  const [isDevelopment, setIsDevelopment] = useState(false);
  const isClient = useIsClient();

  useEffect(() => {
    if (isClient) {
      const isDev = window.location.hostname === 'localhost' || 
                   window.location.hostname === '127.0.0.1' ||
                   window.location.hostname.includes('dev') ||
                   window.location.port === '3000';
      setIsDevelopment(isDev);
    }
  }, [isClient]);

  return isDevelopment;
}