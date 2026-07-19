import { FACILITY_OPTIONS, Showroom } from "@/types/showroom";
import Image from "next/image";
import Link from "next/link";

const LABEL_MAP = Object.fromEntries(
  FACILITY_OPTIONS.map((f) => [f.code, f.label])
);

export function ShowroomCard({ showroom }: { showroom: Showroom }) {
  return (
    <Link
      href={`/showrooms/${showroom.id}`}
      className="flex gap-4 rounded-lg border border-slate-200 p-3 transition-shadow hover:shadow-md"
    >
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-md bg-slate-100">
        <Image
          src={showroom.thumbnailUrl}
          alt={showroom.name}
          fill
          sizes="112px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate font-semibold text-slate-900">{showroom.name}</p>
        <p className="truncate text-xs text-slate-500">
          {showroom.prefecture}
          {showroom.city}
        </p>

        <div className="flex flex-wrap gap-1 pt-1">
          {showroom.facilities.map((code) => (
            <span
              key={code}
              className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] text-slate-600"
            >
              {LABEL_MAP[code]}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
          <span>月間来場者数 {showroom.monthlyVisitors.toLocaleString()}人</span>
          <span>展示可能期間 {showroom.availableFrom}〜</span>
        </div>
      </div>
    </Link>
  );
}
