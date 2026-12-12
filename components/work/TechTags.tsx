/** Tool chips. "ink" on cream sheets, "page" on the page itself (follows the tone). */
export function TechTags({ items, tone = "ink" }: { items: string[]; tone?: "ink" | "page" }) {
  const chip =
    tone === "page" ? "border-chalk/25 text-chalk-muted" : "border-ink-soft/30 text-ink-soft";
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tools used">
      {items.map((item) => (
        <li key={item} className={`rounded border px-2 py-0.5 font-mono text-[0.7rem] ${chip}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}
