interface Props {
  label: string;
  value: string;
}

export function MetadataRow({ label, value }: Props) {
  return (
    <div className="flex items-center justify-between py-2 text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
