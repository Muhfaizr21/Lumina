import { useState, type FormEvent } from 'react';
import { CalendarBlank, Plus } from '@phosphor-icons/react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useToast } from '../context/ToastContext';
import { cn } from '../utils/cn';

interface CalendarEvent {
  id: string;
  day: number;
  title: string;
  time: string;
}

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** AdminLTE Calendar view with machined day cells and live event scheduling. */
export function CalendarPage() {
  const { pushToast } = useToast();
  const [selectedDay, setSelectedDay] = useState(12);
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: 'ce-1', day: 12, title: 'Sprint 14 review', time: '15:00 WIB' },
    { id: 'ce-2', day: 14, title: 'RBAC walkthrough', time: '10:30 WIB' },
    { id: 'ce-3', day: 18, title: 'Release candidate freeze', time: '17:00 WIB' },
  ]);
  const [titleDraft, setTitleDraft] = useState('');

  const dayEvents = events.filter((e) => e.day === selectedDay);

  function addEvent(e: FormEvent) {
    e.preventDefault();
    if (!titleDraft.trim()) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `ce-${Date.now()}`,
        day: selectedDay,
        title: titleDraft.trim(),
        time: '14:00 WIB',
      },
    ]);
    pushToast({
      tone: 'success',
      title: 'Event scheduled',
      description: `Added "${titleDraft.trim()}" on Day ${selectedDay}.`,
    });
    setTitleDraft('');
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          Calendar
        </h1>
        <p className="mt-0.5 text-xs text-[var(--text-muted)]">
          Monthly milestone planner and quick event scheduler.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Card
          title="Monthly Grid"
          subtitle="Select any day to inspect or schedule events"
          surface="elevated"
          className="lg:col-span-8"
        >
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[var(--text-muted)]">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-1.5">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const count = events.filter((e) => e.day === day).length;
              const selected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={cn(
                    'flex h-16 flex-col items-start justify-between rounded-xl border p-2 text-left transition-colors',
                    selected
                      ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]',
                  )}
                >
                  <span className="tabular-nums text-xs font-semibold text-[var(--text-primary)]">
                    {day}
                  </span>
                  {count > 0 && (
                    <Badge tone="info" className="px-1.5 py-0 text-[10px]">
                      {count}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        <Card
          title={`Schedule · Day ${selectedDay}`}
          subtitle="Events on selected date"
          surface="elevated"
          className="lg:col-span-4"
        >
          <div className="space-y-4">
            <form onSubmit={addEvent} className="flex gap-2">
              <label htmlFor="cal-event" className="sr-only">
                New event title
              </label>
              <input
                id="cal-event"
                type="text"
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                placeholder="Add event..."
                className="h-9 flex-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
              <Button
                type="submit"
                variant="contrast"
                size="sm"
                leftIcon={<Plus weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />}
              >
                Add
              </Button>
            </form>

            {dayEvents.length === 0 ? (
              <p className="bg-hatched rounded-xl border border-dashed border-[var(--border-hairline)] p-6 text-center text-xs text-[var(--text-muted)]">
                No events scheduled for Day {selectedDay}.
              </p>
            ) : (
              <ul className="space-y-2">
                {dayEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs"
                  >
                    <CalendarBlank
                      weight="duotone"
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[var(--text-primary)]">
                        {ev.title}
                      </p>
                      <p className="mt-0.5 text-[var(--text-muted)]">{ev.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
