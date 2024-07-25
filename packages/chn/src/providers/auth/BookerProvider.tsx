'use client';

import React, {
  createContext, ReactNode, useContext, useEffect, useState,
} from 'react';
import request from 'gac/src/services/request';

interface Booker {
    // Define the structure of the booker object based on your API response
    id: string;
    name: string;
}

interface BookerContextType {
    booker: Booker | null;
    loading: boolean;
    error: string | null;
    logout: () => NonNullable<unknown>;
}

const BookerContext = createContext<BookerContextType | undefined>(undefined);

export const useBooker = (): BookerContextType => {
  const context = useContext(BookerContext);
  if (!context) {
    throw new Error('useBooker must be used within a BookerProvider');
  }
  return context;
};

interface BookerProviderProps {
    children: ReactNode;
}

export const BookerProvider: React.FC<BookerProviderProps> = ({ children }) => {
  const [booker, setBooker] = useState<Booker | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooker = async () => {
    setLoading(true);
    try {
      const response = await request({
        path: 'booker/auth',
        method: 'GET',
        requestType: 'json',
      });
      setBooker(response.data.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem('booker-token');
    setBooker(null);
  };
  const refresh = () => {
    fetchBooker();
  };

  useEffect(() => {
    fetchBooker();
  }, []);

  return (
        <BookerContext.Provider value={{
          booker, loading, error, logout, refresh,
        }}>
            {children}
        </BookerContext.Provider>
  );
};
