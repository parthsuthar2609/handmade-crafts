/** Small single-series charts in plain HTML. One measure per chart, one colour, values readable as text. */

const shortDay = (day: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));

export function ColumnChart({ data, format }: { data: { day: string; value: number }[]; format: (value: number) => string }) {
  const max = Math.max(...data.map((point) => point.value), 0);
  return (
    <div>
      <p className="mb-2 text-xs text-graphite">Highest day: {format(max)}</p>
      <ul className="flex h-44 items-end gap-0.5 border-b border-line">
        {data.map((point) => (
          <li key={point.day} tabIndex={0} aria-label={`${shortDay(point.day)}: ${format(point.value)}`} className="group relative flex h-full flex-1 items-end justify-center">
            <span className="w-full max-w-6 rounded-t-[4px] bg-lavender-deep group-hover:bg-plum group-focus:bg-plum" style={{ height: max ? `${(point.value / max) * 100}%` : 0 }} />
            <span aria-hidden className="pointer-events-none absolute top-0 z-10 hidden whitespace-nowrap rounded bg-black px-2 py-1 text-xs text-white group-hover:block group-focus:block">
              {shortDay(point.day)}: {format(point.value)}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-between text-xs text-graphite">
        <span>{shortDay(data[0].day)}</span>
        <span>{shortDay(data[data.length - 1].day)}</span>
      </div>
    </div>
  );
}

export function BarList({ rows }: { rows: { key: string; label: string; amount: number; text: string }[] }) {
  const max = Math.max(...rows.map((row) => row.amount), 0);
  if (rows.length === 0) return <p className="text-sm text-graphite">No orders yet.</p>;
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.key} title={`${row.label}: ${row.text}`}>
          <div className="mb-1 flex justify-between gap-4 text-sm">
            <span className="truncate">{row.label}</span>
            <span className="shrink-0 text-graphite">{row.text}</span>
          </div>
          <div className="h-2" aria-hidden>
            <div className="h-2 rounded-r-[4px] bg-lavender-deep" style={{ width: max ? `${(row.amount / max) * 100}%` : 0 }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
