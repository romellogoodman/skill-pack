import { createContext, useContext } from 'react';

export const PrefsContext = createContext(null);

export function usePrefs() {
  const prefs = useContext(PrefsContext);
  if (!prefs) throw new Error('usePrefs must be used inside PrefsContext.Provider');
  return prefs;
}
