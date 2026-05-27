import { Hymn, hymns } from '@/data/hymns';
import React, { createContext, useContext } from 'react';

interface HymnContextType {
  hymns: Hymn[];
  searchHymns: (query: string) => Hymn[];
  getHymnById: (id: string | number) => Hymn | undefined;
}

const HymnContext = createContext<HymnContextType | undefined>(undefined);

export function HymnProvider({ children }: { children: React.ReactNode }) {
  const searchHymns = (query: string): Hymn[] => {
    const lowerQuery = query.toLowerCase();
    return hymns.filter(hymn =>
      hymn.title.toLowerCase().includes(lowerQuery) ||
      hymn.firstLine.toLowerCase().includes(lowerQuery) ||
      hymn.number.toString().includes(lowerQuery)
    );
  };

  const getHymnById = (id: string | number): Hymn | undefined => {
    const numId = typeof id === 'string' ? parseInt(id, 10) : id;
    return hymns.find(hymn => hymn.id === numId);
  };

  const value: HymnContextType = {
    hymns,
    searchHymns,
    getHymnById,
  };

  return (
    <HymnContext.Provider value={value}>
      {children}
    </HymnContext.Provider>
  );
}

export function useHymns(): HymnContextType {
  const context = useContext(HymnContext);
  if (!context) {
    throw new Error('useHymns must be used within a HymnProvider');
  }
  return context;
}
