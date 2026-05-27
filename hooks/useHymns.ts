import { db } from '@/config/firebase';
import { Hymn } from '@/data/hymns';
import { addDoc, collection, deleteDoc, getDocs, onSnapshot, query, where } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';

interface UseHymnsReturn {
  hymns: Hymn[];
  loading: boolean;
  error: string | null;
  addHymn: (hymn: Omit<Hymn, 'id'>) => Promise<void>;
  deleteHymn: (id: number) => Promise<void>;
  searchHymns: (query: string) => Hymn[];
}

export function useHymns(): UseHymnsReturn {
  const [hymns, setHymns] = useState<Hymn[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const unsubscribe = onSnapshot(
      query(collection(db, 'hymns'), where('addedByAdmin', '==', true)),
      (snapshot) => {
        try {
          const data: Hymn[] = [];
          snapshot.forEach((doc) => {
            data.push({ id: doc.data().id, ...doc.data() } as Hymn);
          });
          // Sort by hymn number
          data.sort((a, b) => a.number - b.number);
          setHymns(data);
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

  const addHymn = useCallback(async (hymnData: Omit<Hymn, 'id'>) => {
    try {
      await addDoc(collection(db, 'hymns'), {
        ...hymnData,
        createdAt: new Date(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add hymn');
      throw err;
    }
  }, []);

  const deleteHymn = useCallback(async (id: number) => {
    try {
      const q = query(collection(db, 'hymns'), where('id', '==', id));
      const snapshot = await getDocs(q);
      const promises = snapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(promises);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete hymn');
      throw err;
    }
  }, []);

  const searchHymns = useCallback((searchQuery: string): Hymn[] => {
    const query = searchQuery.toLowerCase();
    return hymns.filter(
      hymn =>
        hymn.title.toLowerCase().includes(query) ||
        hymn.firstLine.toLowerCase().includes(query) ||
        hymn.number.toString().includes(query)
    );
  }, [hymns]);

  return {
    hymns,
    loading,
    error,
    addHymn,
    deleteHymn,
    searchHymns,
  };
}
