/**
 * Honest placeholder: genuine, approved product photography has not yet
 * been supplied for this catalog (see docs/PRODUCT-CONTENT-RESEARCH.md and
 * the owner checklist). We render a clearly-labeled placeholder rather than
 * a stock or AI-generated image presented as a real product photo.
 */
export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-(--color-sand) px-4 text-center">
      <span className="text-[11px] font-medium uppercase tracking-wider text-(--color-ink-soft)">
        Photography pending
      </span>
      <span className="font-display text-sm text-(--color-olive)">{label}</span>
    </div>
  );
}
