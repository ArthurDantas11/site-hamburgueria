interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Buscar no cardápio…"
      aria-label="Buscar no cardápio"
      className="h-12 w-full rounded-control border border-line bg-surface px-4 text-base text-cream placeholder:text-muted focus:border-amber"
    />
  );
}
