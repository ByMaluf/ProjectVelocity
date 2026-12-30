export function Finish({ name, swatch }: { name: string; swatch: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden className="size-5 rounded-full border border-line-strong" style={{ backgroundColor: swatch }} />
      {name}
    </span>
  );
}
