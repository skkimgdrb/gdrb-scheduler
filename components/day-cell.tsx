"use client";

import { Schedule } from "@/lib/types";
import { ScheduleCard } from "./schedule-card";
import { cn } from "@/lib/utils";

interface DayCellProps {
  day: number | null;
  schedules: Schedule[];
  isToday?: boolean;
  isWeekend?: boolean;
}

export function DayCell({ day, schedules, isToday, isWeekend }: DayCellProps) {
  if (day === null) {
    return <div className="min-h-[120px] bg-muted/30" />;
  }

  return (
    <div
      className={cn(
        "min-h-[120px] border-r border-b border-border p-1 transition-colors",
        isWeekend && "bg-muted/20",
        isToday && "bg-blue-50/50 dark:bg-blue-950/20"
      )}
    >
      {/* 날짜 숫자 */}
      <div className="mb-1 flex items-center justify-between">
        <span
          className={cn(
            "flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold",
            isToday
              ? "bg-blue-600 text-white"
              : isWeekend
              ? "text-muted-foreground"
              : "text-foreground"
          )}
        >
          {day}
        </span>
        {schedules.length > 0 && (
          <span className="text-xs text-muted-foreground">
            {schedules.length}건
          </span>
        )}
      </div>

      {/* 일정 목록 */}
      <div className="space-y-1 overflow-y-auto max-h-[180px] pr-0.5">
        {schedules.map((schedule) => (
          <ScheduleCard key={schedule.id} schedule={schedule} />
        ))}
      </div>
    </div>
  );
}

