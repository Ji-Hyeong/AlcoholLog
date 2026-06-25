import AsyncStorage from '@react-native-async-storage/async-storage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createContext, type PropsWithChildren, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 15_000,
    },
  },
});

const STORAGE_KEY = 'eumjurok.connection';
const platformBaseUrl = Platform.OS === 'android' ? 'http://10.0.2.2:8080' : 'http://localhost:8080';
const defaultBaseUrl = process.env.EXPO_PUBLIC_API_URL ?? platformBaseUrl;
const previewUserId = Number(process.env.EXPO_PUBLIC_USER_ID);
const defaultUserId = Number.isFinite(previewUserId) && previewUserId > 0 ? previewUserId : null;

interface ConnectionContextValue {
  baseUrl: string;
  userId: number | null;
  ready: boolean;
  saveConnection: (baseUrl: string, userId: number) => Promise<void>;
}

const ConnectionContext = createContext<ConnectionContextValue | null>(null);

export function AppProviders({ children }: PropsWithChildren) {
  const [baseUrl, setBaseUrl] = useState(defaultBaseUrl);
  const [userId, setUserId] = useState<number | null>(defaultUserId);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!stored) return;
        const parsed = JSON.parse(stored) as { baseUrl: string; userId: number };
        setBaseUrl(parsed.baseUrl);
        setUserId(parsed.userId);
      })
      .finally(() => setReady(true));
  }, []);

  const value = useMemo<ConnectionContextValue>(
    () => ({
      baseUrl,
      userId,
      ready,
      saveConnection: async (nextBaseUrl, nextUserId) => {
        const normalized = nextBaseUrl.trim().replace(/\/$/, '');
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ baseUrl: normalized, userId: nextUserId }),
        );
        setBaseUrl(normalized);
        setUserId(nextUserId);
        queryClient.clear();
      },
    }),
    [baseUrl, ready, userId],
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ConnectionContext.Provider value={value}>{children}</ConnectionContext.Provider>
    </QueryClientProvider>
  );
}

export function useConnection() {
  const context = useContext(ConnectionContext);
  if (!context) {
    throw new Error('useConnection must be used within AppProviders.');
  }
  return context;
}
