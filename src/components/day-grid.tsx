/** The course as a periodic table: one tile per day. */
export function DayGrid({ days }: { days: number }) {
  return (
    <ol aria-label={`${days} daily lessons`} className="grid grid-cols-10 gap-1">
      {Array.from({ length: days }, (_, i) => (
        <li
          key={i}
          className="flex aspect-square items-center justify-center rounded-sm border border-primary-foreground/25 text-[11px] font-semibold tabular-nums odd:bg-primary-foreground/5 last:border-accent last:bg-accent last:text-accent-foreground"
        >
          {i + 1}
        </li>
      ))}
    </ol>
  );
}
