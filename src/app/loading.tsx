export default function Loading() {
  return (
    <div
      role="status"
      aria-label="جاري التحميل"
      className="fixed inset-x-0 top-0 z-[90] h-1 overflow-hidden bg-[var(--color-surface-2)]"
    >
      <span className="block h-full w-1/3 animate-pulse bg-[var(--gold-400)]" />
    </div>
  );
}
