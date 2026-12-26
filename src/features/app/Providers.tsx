"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { useCartStore } from "@/features/cart/store";
import { FeedbackHost } from "@/features/feedback/FeedbackHost";

// Client-side state for the whole app: TanStack Query for server data, the persisted Zustand cart.
export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { staleTime: 30_000, retry: 1 } } }));
  useEffect(() => {
    useCartStore.persist.rehydrate();
    // Keep tabs in sync: another tab changed the cart.
    const onStorage = (e: StorageEvent) => e.key === "dastineh_cart" && useCartStore.persist.rehydrate();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return (
    <QueryClientProvider client={client}>
      {children}
      <FeedbackHost />
    </QueryClientProvider>
  );
}
