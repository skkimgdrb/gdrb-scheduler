"use client";

import { Schedule } from "@/lib/types";
import { dayColors } from "@/lib/data";
import { Check, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScheduleCardProps {
  schedule: Schedule;
}

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  const colors = dayColors[schedule.dayOfWeek] || {
    bg: "bg-gray-400",
    text: "text-white",
  };

  return (
    <div
      className={cn(
        "group relative rounded-lg p-2 transition-all hover:scale-[1.02] hover:shadow-md",
        schedule.isCompleted
          ? "bg-muted/50 opacity-70"
          : "bg-card border border-border shadow-sm"
      )}
    >
      {/* 완료 표시 */}
      {schedule.isCompleted && (
        <div className="absolute -right-1 -top-1 rounded-full bg-emerald-500 p-0.5">
          <Check className="h-3 w-3 text-white" />
        </div>
      )}

      {/* 시간 */}
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="h-3 w-3" />
        <span className="font-medium">{schedule.time}</span>
      </div>

      {/* 제목 */}
      <p
        className={cn(
          "mt-1 line-clamp-2 text-sm font-medium leading-tight",
          schedule.isCompleted && "line-through"
        )}
      >
        {schedule.title}
      </p>

      {/* 부서 */}
      <div className="mt-1.5">
        <span
          className={cn(
            "inline-block rounded-full px-2 py-0.5 text-[10px] font-medium",
            colors.bg,
            colors.text
          )}
        >
          {schedule.department}
        </span>
      </div>
    </div>
  );
}

