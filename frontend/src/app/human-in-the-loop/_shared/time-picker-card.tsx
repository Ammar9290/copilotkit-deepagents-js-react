"use client";

/**
 * Not on any page. The HITL Overview imports `TimePickerCard` / `TimeSlot`
 * from `./time-picker-card`, useInterrupt from `./_components/time-picker-card`,
 * and both feed it `{ topic, attendee, slots, onSubmit }` (plus `status` in the
 * tool-based one). The resolve payload — `{ chosen_time, chosen_label }` or
 * `{ cancelled: true }` — is the contract the backend `schedule_meeting` reads.
 */

import { useState } from "react";

export type TimeSlot = { label: string; iso: string };
export type PickResult =
  | { chosen_time: string; chosen_label: string }
  | { cancelled: true };

export function TimePickerCard({
  topic,
  attendee,
  slots,
  status,
  onSubmit,
}: {
  topic: string;
  attendee?: string;
  slots: TimeSlot[];
  status?: string;
  onSubmit: (result: PickResult) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const done = picked !== null || status === "complete";

  return (
    <div
      data-testid="time-picker-card"
      className="my-2 max-w-md rounded-xl border border-indigo-200 bg-white p-4 shadow-sm dark:border-indigo-900 dark:bg-slate-900"
    >
      <p className="text-sm font-semibold">Pick a time for {topic}</p>
      {attendee && <p className="text-xs text-slate-500">with {attendee}</p>}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {slots.map((s) => (
          <button
            key={s.iso}
            disabled={done}
            onClick={() => {
              setPicked(s.label);
              onSubmit({ chosen_time: s.iso, chosen_label: s.label });
            }}
            className={`rounded-md border px-2 py-1.5 text-xs ${
              picked === s.label
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-slate-300 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:hover:bg-slate-800"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button
          disabled={done}
          onClick={() => {
            setPicked("cancelled");
            onSubmit({ cancelled: true });
          }}
          className="text-xs text-slate-500 underline disabled:opacity-50"
        >
          Cancel
        </button>
        {picked && (
          <span data-testid="time-picker-result" className="text-xs font-medium text-emerald-700">
            {picked === "cancelled" ? "Cancelled" : `Booked: ${picked}`}
          </span>
        )}
      </div>
    </div>
  );
}

/** Not on any page — imported by useInterrupt and Headless as `generateFallbackSlots`. */
export function generateFallbackSlots(): TimeSlot[] {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const at = (h: number) => {
    const x = new Date(d);
    x.setHours(h, 0, 0, 0);
    return x.toISOString();
  };
  return [
    { label: "Tomorrow 10:00 AM", iso: at(10) },
    { label: "Tomorrow 2:00 PM", iso: at(14) },
  ];
}
