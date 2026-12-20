"use client";

const BARS = [36, 48, 42, 61, 58, 74, 68, 82, 79, 88, 84, 92];

const EVENTS = [
  { label: "Активация · когорта D1", detail: "−11% → гипотеза готова", status: "bg-ember" },
  { label: "Биллинг · очередь webhook", detail: "Linear · назначено команде", status: "bg-aurora" },
  { label: "Поток prod-eu-central", detail: "99.4% успешных прогонов", status: "bg-pulse" },
];

export function PulseOrb() {
  return (
    <div className="mx-auto w-full max-w-lg min-w-0 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-glass overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3 text-xs text-[var(--muted)]">
        <span className="font-mono">workspace / prod</span>
        <span className="inline-flex items-center gap-1.5 font-mono">
          <span className="h-2 w-2 rounded-full bg-pulse" />
          online
        </span>
      </div>

      <div className="grid grid-cols-3 border-b border-[var(--border)]">
        <div className="border-r border-[var(--border)] p-4">
          <div className="text-xs text-[var(--muted)]">Прогоны</div>
          <div className="mt-1 font-mono text-lg font-medium tabular-nums">18 420</div>
        </div>
        <div className="border-r border-[var(--border)] p-4">
          <div className="text-xs text-[var(--muted)]">Латентность</div>
          <div className="mt-1 font-mono text-lg font-medium tabular-nums">142 ms</div>
        </div>
        <div className="p-4">
          <div className="text-xs text-[var(--muted)]">Успешно</div>
          <div className="mt-1 font-mono text-lg font-medium tabular-nums">99.4%</div>
        </div>
      </div>

      <div className="border-b border-[var(--border)] px-5 py-5">
        <div className="flex h-28 items-end gap-1.5">
          {BARS.map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t-sm ${i === BARS.length - 1 ? "bg-aurora" : "bg-ink-700/20 dark:bg-white/10"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {EVENTS.map((ev) => (
          <div key={ev.label} className="flex items-center justify-between gap-3 px-5 py-3 text-xs">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${ev.status}`} />
              <span className="truncate font-medium">{ev.label}</span>
            </div>
            <span className="shrink-0 font-mono text-[var(--muted)]">{ev.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
