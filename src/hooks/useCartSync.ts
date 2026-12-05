import { useEffect } from "react";
import { useCartStore } from "@/stores/cart";
export function useCartSync(): void {
  const syncCart = useCartStore((state) => state.syncCart);
  useEffect(() => {
    async function hydrate(): Promise<void> {
      await useCartStore.persist.rehydrate();
      await syncCart();
    }
    void hydrate();
    function onVisibility(): void {
      if (document.visibilityState === "visible") {
        void syncCart();
      }
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [syncCart]);
}
