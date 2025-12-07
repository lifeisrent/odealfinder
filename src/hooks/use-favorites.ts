'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'favoriteMarts';

export function useFavorites() {
  const [favoriteMarts, setFavoriteMarts] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // This effect runs only on the client, after the component has mounted.
    setIsMounted(true);
    try {
      const item = window.localStorage.getItem(FAVORITES_KEY);
      if (item) {
        setFavoriteMarts(JSON.parse(item));
      }
    } catch (error) {
      console.error('Error reading favorites from localStorage', error);
    }
  }, []);

  useEffect(() => {
    // This effect runs only on the client and when favoriteMarts state changes.
    if (isMounted) {
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteMarts));
      } catch (error) {
        console.error('Error writing favorites to localStorage', error);
      }
    }
  }, [favoriteMarts, isMounted]);

  const toggleFavorite = useCallback((martId: string) => {
    if (!isMounted) return;
    setFavoriteMarts((prev) =>
      prev.includes(martId)
        ? prev.filter((id) => id !== martId)
        : [...prev, martId]
    );
  }, [isMounted]);

  const isFavorite = useCallback(
    (martId: string) => {
      if (!isMounted) return false;
      return favoriteMarts.includes(martId);
    },
    [favoriteMarts, isMounted]
  );
  
  // On initial server render and client-side pre-hydration, return dummy values.
  if (!isMounted) {
    return {
        favoriteMarts: [],
        toggleFavorite: () => {},
        isFavorite: () => false,
    }
  }

  return { favoriteMarts, toggleFavorite, isFavorite };
}
