import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <h1 className="text-4xl font-semibold">{t("title")}</h1>
      <p className="mt-3 max-w-md text-(--color-ink-soft)">{t("body")}</p>
      <Link href="/" className="mt-8 rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
        {t("cta")}
      </Link>
    </div>
  );
}
