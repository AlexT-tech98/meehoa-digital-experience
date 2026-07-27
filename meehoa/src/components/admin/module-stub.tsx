export function ModuleStub({
  title,
  eyebrow,
  note,
}: {
  title: string;
  eyebrow: string;
  note: string;
}) {
  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">{title}</h1>
      <div className="mt-8 max-w-lg rounded-sm border hairline bg-cream p-6">
        <p className="text-[14px] leading-relaxed text-clay">{note}</p>
      </div>
    </div>
  );
}
