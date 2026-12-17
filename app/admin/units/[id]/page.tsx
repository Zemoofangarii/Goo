import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { UnitForm } from "@/components/admin/UnitForm";
import { createClient } from "@/lib/supabase/server";
import type { Unit } from "@/lib/types";

export default async function EditUnit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await getTranslations("admin.unit");
  const sb = await createClient();
  const { data } = await sb.from("units").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <div>
      <h1 className="display mb-8 text-5xl">{t("editTitle")}</h1>
      <UnitForm unit={data as Unit} />
    </div>
  );
}
