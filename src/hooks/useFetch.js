import { useState, useEffect, useRef } from 'react';
import { fetchNotifications } from '../api/mockApi';

export function useFetch(query) {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // 1. Prevent race conditions: Track the latest request
  const latestRequestId = useRef(0);

  useEffect(() => {
    let isMounted = true; // Edge case: Component unmount tracking

    latestRequestId.current += 1;
    const currentRequestId = latestRequestId.current;

    setIsLoading(true);
    setError(null);

    fetchNotifications(query)
      .then((data) => {
        // Edge case: Ensure correct results for the latest query only (Stale Data Protection)
        // AND ensure component is still mounted
        if (!isMounted || currentRequestId !== latestRequestId.current) {
          return; // Ignore stale response or update if unmounted
        }

        setResults(data);
        setIsLoading(false);
      })
      .catch((err) => {
        if (!isMounted || currentRequestId !== latestRequestId.current) {
          return;
        }
        setError(err.message || 'Failed to fetch');
        setIsLoading(false);
      });


    return () => {
      isMounted = false;
    };
  }, [query]);

  return { results, isLoading, error };
}
