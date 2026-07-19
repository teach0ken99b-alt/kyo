import { NextResponse } from "next/server";

const showroomData = {
  "1": {
    id: "1",
    name: "Techzeron Startup Lab東京",
    prefecture: "東京都",
    city: "新宿区",
    address: "西新宿1-24-1",
    access: "JR新宿駅より徒歩5分",
    businessHours: "10:00〜17:00",
    closedDays: "水曜日（祝日の場合は営業）・年末年始",
    monthlyVisitors: 2150,
    availableFrom: "2024-06-01",
    photos: [
      { id: "p1", url: "/placeholder.svg" },
      { id: "p2", url: "/placeholder.svg" },
      { id: "p3", url: "/placeholder.svg" },
    ],
    facilities: ["kitchen", "bath", "toilet", "washroom"],
    visitorProfile: {
      genderRatio: { male: 48, female: 52 },
      ageBrackets: [
        { label: "20代", percentage: 11 },
        { label: "30代", percentage: 27 },
        { label: "40代", percentage: 27 },
        { label: "50代", percentage: 20 },
        { label: "60代以上", percentage: 15 },
      ],
      visitPurpose: [
        { label: "情報収集", percentage: 45 },
        { label: "商品比較", percentage: 30 },
        { label: "新規検討", percentage: 25 },
      ],
    },
    lat: 35.6895,
    lng: 139.6917,
  },
  "2": {
    id: "2",
    name: "Techzeron Startup Lab大阪",
    prefecture: "大阪府",
    city: "大阪市北区",
    address: "梅田3-1-3",
    access: "JR大阪駅より徒歩7分",
    businessHours: "10:00〜17:00",
    closedDays: "水曜日（祝日の場合は営業）・年末年始",
    monthlyVisitors: 1870,
    availableFrom: "2024-07-15",
    photos: [
      { id: "p1", url: "/placeholder.svg" },
      { id: "p2", url: "/placeholder.svg" },
      { id: "p3", url: "/placeholder.svg" },
    ],
    facilities: ["kitchen", "window_door", "exterior"],
    visitorProfile: {
      genderRatio: { male: 50, female: 50 },
      ageBrackets: [
        { label: "20代", percentage: 14 },
        { label: "30代", percentage: 32 },
        { label: "40代", percentage: 24 },
        { label: "50代", percentage: 18 },
        { label: "60代以上", percentage: 12 },
      ],
      visitPurpose: [
        { label: "情報収集", percentage: 40 },
        { label: "商品比較", percentage: 35 },
        { label: "新規検討", percentage: 25 },
      ],
    },
    lat: 34.7055,
    lng: 135.4983,
  },
  "3": {
    id: "3",
    name: "Techzeron Startup Lab福岡",
    prefecture: "福岡県",
    city: "福岡市中央区",
    address: "天神1-4-1",
    access: "福岡市地下鉄天神駅より徒歩5分",
    businessHours: "10:00〜17:00",
    closedDays: "水曜日（祝日の場合は営業）・年末年始",
    monthlyVisitors: 1420,
    availableFrom: "2024-08-01",
    photos: [
      { id: "p1", url: "/placeholder.svg" },
      { id: "p2", url: "/placeholder.svg" },
      { id: "p3", url: "/placeholder.svg" },
    ],
    facilities: ["bath", "washroom", "tile_material", "other"],
    visitorProfile: {
      genderRatio: { male: 45, female: 55 },
      ageBrackets: [
        { label: "20代", percentage: 12 },
        { label: "30代", percentage: 28 },
        { label: "40代", percentage: 25 },
        { label: "50代", percentage: 20 },
        { label: "60代以上", percentage: 15 },
      ],
      visitPurpose: [
        { label: "情報収集", percentage: 42 },
        { label: "商品比較", percentage: 33 },
        { label: "新規検討", percentage: 25 },
      ],
    },
    lat: 33.5903,
    lng: 130.4017,
  },
};

export async function GET(request: Request, { params }: { params: any }) {
  const { id } = await params;
  const showroom = showroomData[id];

  if (!showroom) {
    return NextResponse.json(
      {
        error: {
          code: "E004",
          message: "指定のショールームが見つかりません。",
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json(showroom);
}
