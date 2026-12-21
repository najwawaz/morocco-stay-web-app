export default function Spinner({ label = 'Chargement…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <span className="w-10 h-10 rounded-full border-4 border-terracotta-200 border-t-terracotta-500 animate-spin" />
      <p className="text-sm text-ink-500">{label}</p>
    </div>
  );
}
