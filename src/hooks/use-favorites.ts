'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'favoriteMarts';

export function useFavorites() {
  const [favoriteMarts, setFavoriteMarts] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(FAVORITES_KEY);
      if (item) {
        setFavoriteMarts(JSON.parse(item));
      }
    } catch (error) {
      console.error('Error reading favorites from localStorage', error);
    }
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteMarts));
      } catch (error) {
        console.error('Error writing favorites to localStorage', error);
      }
    }
  }, [favoriteMarts, isMounted]);

  const toggleFavorite = useCallback((martId: string) => {
    setFavoriteMarts((prev) =>
      prev.includes(martId)
        ? prev.filter((id) => id !== martId)
        : [...prev, martId]
    );
  }, []);

  const isFavorite = useCallback(
    (martId: string) => {
      return favoriteMarts.includes(martId);
    },
    [favoriteMarts]
  );
  
  if (!isMounted) {
    return {
        favoriteMarts: [],
        toggleFavorite: () => {},
        isFavorite: () => false,
    }
  }

  return { favoriteMarts, toggleFavorite, isFavorite };
}
