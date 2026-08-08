import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { CatalogPriceItem, PriceCategory } from "@/config/servicePriceCatalog";

type OverridesMap = Record<string, Partial<CatalogPriceItem>>;

const CACHE_KEY = "mds:price-overrides:v1";

function readCache(): OverridesMap | null {
  try {
    const raw = typeof window !== "undefined" && window.localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as OverridesMap) : null;
  } catch {
    return null;
  }
}

function writeCache(map: OverridesMap) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(map));
  } catch {
    /* ignore */
  }
}

/**
 * Busca os overrides gravados em `service_price_overrides` e mescla com o cache.
 * Retorna imediatamente o cache local (SWR) e revalida em background.
 */
export function usePriceOverrides(category?: PriceCategory) {
  const [overrides, setOverrides] = useState<OverridesMap>(() => readCache() ?? {});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data: rows, error } = await supabase.rpc("get_service_price_overrides_public");
      if (cancelled || error || !data) return;
      const next: OverridesMap = { ...(readCache() ?? {}) };
      const data = (rows ?? []).filter((row) => (category ? row.key.startsWith(`${category}.`) : true));
      for (const row of data as Array<{ key: string; price?: string | null; duration?: string | null; item?: string | null }>) {
        const partial: Partial<CatalogPriceItem> = {};
        if (row.price) partial.price = row.price;
        if (row.duration) partial.duration = row.duration;
        if (row.item) partial.item = row.item;
        if (Object.keys(partial).length) next[row.key] = partial;
      }
      writeCache(next);
      setOverrides(next);
    })();
    return () => {
      cancelled = true;
    };
  }, [category]);

  return overrides;
}