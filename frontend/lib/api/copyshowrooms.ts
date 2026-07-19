import { SearchFilters, ShowroomSearchResponse } from "@/types/showroom";

// 仕様書 3.2: GET /api/showrooms
// パラメータ: q, prefecture, category, equipments[], visitor_attribute,
//            available_from/to, sort, page, limit

function buildQuery(filters: SearchFilters): string {
  const params = new URLSearchParams();

  if (filters.prefecture) params.set("prefecture", filters.prefecture);
  if (filters.area) params.set("area", filters.area);
  if (filters.visitorAttribute) {
    params.set("visitor_attribute", filters.visitorAttribute);
  }
  filters.categories.forEach((c) => params.append("equipments[]", c));
  params.set("page", String(filters.page));
  params.set("limit", String(filters.limit));

  return params.toString();
}

export async function fetchShowrooms(
  filters: SearchFilters
): Promise<ShowroomSearchResponse> {
  const query = buildQuery(filters);
  const res = await fetch(`/api/showrooms?${query}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    // 仕様書 3.3 共通エラーコード形式: { error: { code, message } }
    const body = await res.json().catch(() => null);
    const message = body?.error?.message ?? "検索に失敗しました。";
    throw new Error(message);
  }

  return res.json();
}
