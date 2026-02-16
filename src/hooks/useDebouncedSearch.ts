import { useCallback, useRef, useState } from 'react';

/**
 * Custom hook for debounced search input.
 * Delays the callback execution by the specified delay (ms).
 */
export function useDebouncedSearch(callback: (value: string) => void, delay = 400) {
  const [searchTerm, setSearchTerm] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearch = useCallback(
    (value: string) => {
      setSearchTerm(value);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        callback(value);
      }, delay);
    },
    [callback, delay]
  );

  return { searchTerm, handleSearch };
}
