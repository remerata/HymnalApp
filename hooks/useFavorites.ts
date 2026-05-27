import { db } from '@/config/firebase';
import { addDoc, collection, deleteDoc, query as firestoreQuery, getDocs, onSnapshot, where } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

export interface FavoriteHymn {
  id: string;
  hymnId: number;
  hymnNumber: number;
  title: string;
  firstLine: string;
  addedAt: Date;
}

interface UseFavoritesReturn {
  favorites: FavoriteHymn[];
  loading: boolean;
  error: string | null;
  isFavorite: (hymnId: number) => boolean;
  addFavorite: (hymn: Omit<FavoriteHymn, 'id' | 'addedAt'>) => Promise<void>;
  removeFavorite: (hymnId: number) => Promise<void>;
  toggleFavorite: (hymnData: Omit<FavoriteHymn, 'id' | 'addedAt'>) => Promise<void>;
  clearFavorites: () => Promise<void>;
  clearAllFavorites: () => Promise<void>;
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<FavoriteHymn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = onSnapshot(
      collection(db, 'favorites'),
      (snapshot) => {
        try {
          const data: FavoriteHymn[] = [];
          snapshot.forEach((doc) => {
            const docData = doc.data();
            data.push({
              id: doc.id,
              hymnId: docData.hymnId,
              hymnNumber: docData.hymnNumber,
              title: docData.title,
              firstLine: docData.firstLine,
              addedAt: docData.addedAt?.toDate?.() || new Date(),
            } as FavoriteHymn);
          });
          data.sort((a, b) => a.hymnNumber - b.hymnNumber);
          setFavorites(data);
          setLoading(false);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setLoading(false);
        }
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const isFavorite = useCallback((hymnId: number): boolean => {
    return favorites.some(f => f.hymnId === hymnId);
  }, [favorites]);

  const addFavorite = useCallback(async (hymnData: Omit<FavoriteHymn, 'id' | 'addedAt'>) => {
    try {
      if (!isFavorite(hymnData.hymnId)) {
        await addDoc(collection(db, 'favorites'), {
          ...hymnData,
          addedAt: new Date(),
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add favorite');
      throw err;
    }
  }, [isFavorite]);

  const removeFavorite = useCallback(async (hymnId: number) => {
    try {
      const q = firestoreQuery(collection(db, 'favorites'), where('hymnId', '==', hymnId));
      const snapshot = await getDocs(q);
      const promises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(promises);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove favorite');
      throw err;
    }
  }, []);

  const toggleFavorite = useCallback(async (hymnData: Omit<FavoriteHymn, 'id' | 'addedAt'>) => {
    try {
      if (isFavorite(hymnData.hymnId)) {
        await removeFavorite(hymnData.hymnId);
      } else {
        await addFavorite(hymnData);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle favorite');
      throw err;
    }
  }, [isFavorite, addFavorite, removeFavorite]);

  const clearFavorites = useCallback(async () => {
    try {
      const snapshot = await getDocs(collection(db, 'favorites'));
      const promises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(promises);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to clear favorites');
      throw err;
    }
  }, []);

  return {
    favorites,
    loading,
    error,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    clearAllFavorites: clearFavorites,
  };
}

