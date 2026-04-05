import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, useState } from 'react';

export const QueryProvider = ({ children }: { children: ReactNode }) => {
      // Храним клиент в state, чтобы он не пересоздавался при возможных ререндерах App
      const [queryClient] = useState(() => new QueryClient({
            defaultOptions: {
                  queries: {
                        refetchOnWindowFocus: false, // В Jamstack данные статичны, нет смысла дергать их при фокусе окна
                        staleTime: Infinity,         // Данные свежие всегда (пока не перезагрузим страницу)
                  },
            },
      }));

      return (
          <QueryClientProvider client={queryClient}>
                {children}
          </QueryClientProvider>
      );
};