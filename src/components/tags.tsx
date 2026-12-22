export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-card px-3 py-1 text-[0.95rem] text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
