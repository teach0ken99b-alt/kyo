import { SearchFilters } from "@/types/showroom";

export async function fetchShowrooms(filters: SearchFilters) {
  // 1. 検索条件（都道府県）をURLのパラメータに変換
  const params = new URLSearchParams();
  
  if (filters.prefecture) {
    params.append("prefecture", filters.prefecture);
  }

  // 2. 先ほど立ち上げた FastAPI のURLを呼び出す
  const response = await fetch(`http://localhost:8000/api/showrooms?${params.toString()}`);
  
  if (!response.ok) {
    throw new Error("データの取得に失敗しました。");
  }

  // 3. バックエンドから返ってきたJSON（itemsとtotal）をそのまま返す
  return response.json();
}