interface TagListProps {
  items: string[];
}

export default function TagList({ items }: TagListProps) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
