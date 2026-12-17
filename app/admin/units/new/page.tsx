import { getTranslations } from "next-intl/server";
import { UnitForm } from "@/components/admin/UnitForm";

export default async function NewUnit() {
  const t = await getTranslations("admin.unit");
  return (
    <div>
      <h1 className="display mb-8 text-5xl">{t("newTitle")}</h1>
      <UnitForm />
    </div>
  );
}
