"use client";

import { Schedule } from "@/lib/types";
import { DayCell } from "./day-cell";

interface CalendarViewProps {
  schedules: Schedule[];
  year: number;
  month: number;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function CalendarView({ schedules, year, month }: CalendarViewProps) {
  // 해당 월의 첫 날과 마지막 날 계산
  const firstDayOfMonth = new Date(year, month - 1, 1);
  const lastDayOfMonth = new Date(year, month, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startDayOfWeek = firstDayOfMonth.getDay(); // 0 = 일요일

  // 오늘 날짜
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month;
  const todayDate = today.getDate();

  // 날짜별 일정 그룹화
  const schedulesByDate: Record<number, Schedule[]> = {};
  schedules.forEach((schedule) => {
    const scheduleDate = new Date(schedule.date);
    if (
      scheduleDate.getFullYear() === year &&
      scheduleDate.getMonth() + 1 === month
    ) {
      const day = scheduleDate.getDate();
      if (!schedulesByDate[day]) {
        schedulesByDate[day] = [];
      }
      schedulesByDate[day].push(schedule);
    }
  });

  // 캘린더 그리드 생성 (6주 x 7일)
  const calendarDays: (number | null)[] = [];

  // 첫 주의 빈 칸
  for (let i = 0; i < startDayOfWeek; i++) {
    calendarDays.push(null);
  }

  // 실제 날짜
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  // 마지막 주의 빈 칸
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
      {/* 요일 헤더 */}
      <div className="grid grid-cols-7 border-b border-border bg-muted/50">
        {WEEKDAYS.map((day, index) => (
          <div
            key={day}
            className={`py-3 text-center text-sm font-semibold ${
              index === 0
                ? "text-red-500"
                : index === 6
                ? "text-blue-500"
                : "text-foreground"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* 캘린더 그리드 */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          const dayOfWeek = index % 7;
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
          const isToday = isCurrentMonth && day === todayDate;

          return (
            <DayCell
              key={index}
              day={day}
              schedules={day ? schedulesByDate[day] || [] : []}
              isToday={isToday}
              isWeekend={isWeekend}
            />
          );
        })}
      </div>
    </div>
  );
}

