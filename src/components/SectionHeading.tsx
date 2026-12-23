interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber">{eyebrow}</p>}
      <h2 className="text-4xl font-extrabold leading-none sm:text-5xl">{title}</h2>
    </div>
  );
}
