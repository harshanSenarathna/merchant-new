'use client';
import { createContext, useContext } from 'react';

interface EnvContextProps {
  isLive: boolean;
  setIsLive: (value: boolean) => void;
}

export const EnvContext = createContext<EnvContextProps | undefined>(undefined);

export const useEnv = () => {
  const context = useContext(EnvContext);
  if (!context) {
    throw new Error('useEnv must be used within EnvProvider');
  }
  return context;
};
