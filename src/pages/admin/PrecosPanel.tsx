import { useEffect, useMemo, useState } from "react";
import { Helmet } from "@/lib/helmet-compat";
import { Link, useNavigate } from "@/lib/router-compat";
import { toast } from "sonner";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import {
  SERVICE_PRICE_CATALOG,
  PRICE_CATEGORY_LABEL,
  PRICE_CATEGORIES,
  isInstallationRate,
  type CatalogPriceItem,
  type PriceCategory,
} from "@/config/servicePriceCatalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, RefreshCw, Save, RotateCcw, Loader2 } from "lucide-react";

type OverrideRow = {
  key: string;
  category: string;
  item: string | null;
  price: string | null;
  duration: string | null;
  note: string | null;
};

// Todas as categorias com itens cadastrados no catálogo canônico.
const CATEGORIES: PriceCategory[] = PRICE_CATEGORIES.filter((c) =>
  SERVICE_PRICE_CATALOG.some((i) => i.category === c),
);

export default function PrecosPanel() {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [overrides, setOverrides] = useState<Record<string, OverrideRow>>({});
  const [dirty, setDirty] = useState<Record<string, Partial<OverrideRow>>>({});
  const [saving, setSaving] = useState<string | null>(null);
  const [category, setCategory] = useState<PriceCategory>("montagem-moveis");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) {
      setIsAdmin(false);
      return;
    }
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .eq("role", "admin")
      .maybeSingle()
      .then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("service_price_overrides").select("*");
    if (error) {
      toast.error("Falha ao carregar overrides");
    } else {
      const map: Record<string, OverrideRow> = {};
      (data as OverrideRow[] | null)?.forEach((r) => (map[r.key] = r));
      setOverrides(map);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  const items = useMemo(
    () => SERVICE_PRICE_CATALOG.filter((i) => i.category === category),
    [category],
  );

  const getValue = (item: CatalogPriceItem, field: "price" | "duration" | "note") => {
    if (isInstallationRate(item.key)) return item[field] ?? "";
    const d = dirty[item.key]?.[field];
    if (d !== undefined) return d ?? "";
    return overrides[item.key]?.[field] ?? item[field] ?? "";
  };

  const setField = (key: string, field: "price" | "duration" | "note", value: string) => {
    setDirty((prev) => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
  };

  const save = async (item: CatalogPriceItem) => {
    if (isInstallationRate(item.key)) return;
    const patch = dirty[item.key];
    if (!patch) return;
    setSaving(item.key);
    const payload = {
      key: item.key,
      category: item.category,
      item: item.item,
      price: patch.price ?? overrides[item.key]?.price ?? item.price,
      duration: patch.duration ?? overrides[item.key]?.duration ?? item.duration ?? null,
      note: patch.note ?? overrides[item.key]?.note ?? item.note ?? null,
      updated_by: session?.user.id ?? null,
    };
    const { error } = await supabase.from("service_price_overrides").upsert(payload, { onConflict: "key" });
    setSaving(null);
    if (error) {
      toast.error("Falha ao salvar");
    } else {
      toast.success("Preço atualizado — o site já reflete a mudança");
      setDirty((prev) => {
        const { [item.key]: _, ...rest } = prev;
        return rest;
      });
      load();
    }
  };

  const reset = async (item: CatalogPriceItem) => {
    if (isInstallationRate(item.key)) return;
    setSaving(item.key);
    const { error } = await supabase.from("service_price_overrides").delete().eq("key", item.key);
    setSaving(null);
    if (error) {
      toast.error("Falha ao restaurar");
    } else {
      toast.success("Restaurado para o valor padrão");
      setDirty((prev) => {
        const { [item.key]: _, ...rest } = prev;
        return rest;
      });
      load();
    }
  };

  if (isAdmin === false) {
    return (
      <div className="container py-16 text-center">
        <p className="mb-4">Acesso restrito a administradores.</p>
        <Button onClick={() => navigate("/auth")}>Entrar</Button>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-6xl">
      <Helmet>
        <title>Preços do catálogo — Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" /> Admin
        </Link>
        <h1 className="text-2xl font-bold">Preços e duração por serviço</h1>
        <Button variant="ghost" size="sm" className="ml-auto" onClick={load} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
        </Button>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Edite preço, duração ou observação e clique em Salvar. As páginas /eletricista-curitiba
        e as de Montagem de Móveis (Curitiba, SJP, Pinhais, Colombo) refletem em segundos.
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {CATEGORIES.map((c) => (
          <Button
            key={c}
            variant={category === c ? "default" : "outline"}
            size="sm"
            onClick={() => setCategory(c)}
          >
            {PRICE_CATEGORY_LABEL[c]}
          </Button>
        ))}
      </div>
      <div className="rounded-xl border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Preço</TableHead>
              <TableHead>Duração</TableHead>
              <TableHead>Observação</TableHead>
              <TableHead className="w-40 text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((it) => {
              const fixed = isInstallationRate(it.key);
              const hasOverride = !fixed && !!overrides[it.key];
              const isDirty = !!dirty[it.key];
              return (
                <TableRow key={it.key}>
                  <TableCell className="font-medium">
                    {it.item}
                    {fixed && <span className="ml-2 block text-xs text-muted-foreground">Tarifa do motor de orçamento (GitHub)</span>}
                    {hasOverride && (
                      <span className="ml-2 text-xs text-secondary">• editado</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Input disabled={fixed} value={getValue(it, "price")} onChange={(e) => setField(it.key, "price", e.target.value)} />
                  </TableCell>
                  <TableCell>
                    <Input disabled={fixed} value={getValue(it, "duration")} onChange={(e) => setField(it.key, "duration", e.target.value)} />
                  </TableCell>
                  <TableCell>
                    <Input disabled={fixed} value={getValue(it, "note")} onChange={(e) => setField(it.key, "note", e.target.value)} />
                  </TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button size="sm" onClick={() => save(it)} disabled={fixed || !isDirty || saving === it.key}>
                      {saving === it.key ? <Loader2 className="h-3 w-3 animate-spin" /> : <Save className="h-3 w-3" />}
                    </Button>
                    {hasOverride && (
                      <Button size="sm" variant="ghost" onClick={() => reset(it)} disabled={saving === it.key} title="Restaurar padrão">
                        <RotateCcw className="h-3 w-3" />
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}