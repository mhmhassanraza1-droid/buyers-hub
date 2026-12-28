export function StoreMark({
  name,
  color,
  accent,
}: {
  name: string;
  color: string;
  accent: string;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        aspectRatio: "1",
        borderRadius: 12,
        background: accent,
        color,
        display: "grid",
        placeItems: "center",
        fontWeight: 800,
        fontSize: "22rem",
        border: `2px solid ${color}`,
      }}
    >
      {initials}
    </div>
  );
}
