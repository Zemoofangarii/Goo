import { useTranslations } from "next-intl";

const COLORS = {
  pending: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  confirmed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  cancelled: "bg-red-500/15 text-red-600 dark:text-red-400",
} as const;

export function StatusBadge({ status }: { status: keyof typeof COLORS }) {
  const t = useTranslations("admin.status");
  return <span className={`rounded-full px-3 py-1 text-xs font-bold ${COLORS[status]}`}>{t(status)}</span>;
}
