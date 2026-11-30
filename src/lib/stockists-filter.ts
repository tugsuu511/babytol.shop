// Client талд ашиглагдана — stockists-data.ts-ийг энд импортлохгүй (өгөгдөл JS багцад орохгүйн тулд).

export type RegionGroup = "ub" | "aimag";

export type Stockist = {
  id: string;
  name: string;
  /** Салбар эсвэл хаяг — PDF-д таслалаас хойш бичигдсэн хэсэг */
  detail?: string;
};

export type Region = {
  id: string;
  name: string;
  group: RegionGroup;
  stockists: Stockist[];
};

/** Хайлт: том жижиг үсэг, илүү зай, зураасыг үл тооно */
export function normalize(s: string) {
  return s.toLocaleLowerCase("mn").replace(/[\s\-–—]+/g, " ").trim();
}

export function filterRegions(
  list: Region[],
  { query, group, regionId }: { query: string; group: RegionGroup | "all"; regionId: string | null },
): Region[] {
  const q = normalize(query);
  return list
    .filter((r) => (group === "all" || r.group === group) && (!regionId || r.id === regionId))
    .map((r) => {
      if (!q) return r;
      // Бүсийн нэрээр хайвал бүх жагсаалтыг нь харуулна
      if (normalize(r.name).includes(q)) return r;
      return {
        ...r,
        stockists: r.stockists.filter((s) => normalize(`${s.name} ${s.detail ?? ""}`).includes(q)),
      };
    })
    .filter((r) => r.stockists.length > 0);
}
