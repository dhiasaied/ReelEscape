import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { movies } from '../data/movies';

const MyListContext = createContext(null);

function loadInitialIds() {
  try {
    const raw = localStorage.getItem('myListIds');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function MyListProvider({ children }) {
  const [ids, setIds] = useState(loadInitialIds);

  useEffect(() => {
    localStorage.setItem('myListIds', JSON.stringify(ids));
  }, [ids]);

  const add = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const remove = useCallback((id) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const toggle = useCallback((id) => {
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const items = useMemo(() => movies.filter((m) => ids.includes(m.id)), [ids]);

  const value = useMemo(() => ({ ids, items, add, remove, toggle }), [ids, items, add, remove, toggle]);

  return <MyListContext.Provider value={value}>{children}</MyListContext.Provider>;
}

export function useMyList() {
  const ctx = useContext(MyListContext);
  if (!ctx) throw new Error('useMyList must be used within MyListProvider');
  return ctx;
}


