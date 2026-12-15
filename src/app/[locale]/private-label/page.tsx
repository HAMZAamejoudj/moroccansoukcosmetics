import {
  CalendarCheck,
  CheckSquare,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Package,
  Tag,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privateLabel" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function PrivateLabelPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale = localeParam as Locale;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "privateLabel" });

  const rows = [
    ["selection", "selectionBody", CheckSquare],
    ["packaging", "packagingBody", Package],
    ["labeling", "labelingBody", Tag],
    ["samples", "samplesBody", FlaskConical],
    ["documentation", "documentationBody", FileText],
    ["planning", "planningBody", CalendarCheck],
    ["process", "processBody", ClipboardCheck],
  ] as const;

  return (
    <div className="container-site py-16">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold">{t("title")}</h1>
          <p className="mt-4 text-(--color-ink-soft)">{t("intro")}</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-(--color-sand)">
          <Image
            src="/images/site/private-label.webp"
            alt="Moroccan rose water bottle and dried rose buds, ready for private label"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>


      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {rows.map(([titleKey, bodyKey, Icon]) => (
          <div
            key={titleKey}
            className="flex items-start gap-4 rounded-2xl border border-(--color-line) bg-(--color-white) p-6 transition-colors hover:border-(--color-terracotta)"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--color-sand) text-(--color-olive)">
              <Icon size={20} strokeWidth={1.8} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-(--color-olive)">{t(titleKey)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-(--color-ink-soft)">{t(bodyKey)}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-(--color-terracotta)/30 bg-(--color-sand) p-8">
        <h2 className="text-xl font-semibold text-(--color-olive)">{t("designerTitle")}</h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-(--color-ink-soft)">{t("designerBody")}</p>
      </div>

      <Link href="/contact" className="mt-10 inline-block rounded-full bg-(--color-olive) px-6 py-3 text-sm font-medium text-(--color-ivory) hover:bg-(--color-olive-dark)">
        {t("cta")}
      </Link>
    </div>
  );
}
