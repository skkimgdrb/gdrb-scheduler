"use client";

import { useState, useMemo } from "react";
import { CalendarView } from "@/components/calendar-view";
import { FilterPanel } from "@/components/filter-panel";
import { schedules } from "@/lib/data";
import { FilterState, Schedule } from "@/lib/types";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // 2025년 12월
  const [filter, setFilter] = useState<FilterState>({
    departments: [],
    showCompleted: true,
    showIncomplete: true,
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;

  // 필터링된 일정
  const filteredSchedules = useMemo(() => {
    return schedules.filter((schedule) => {
      // 상태 필터
      if (schedule.isCompleted && !filter.showCompleted) return false;
      if (!schedule.isCompleted && !filter.showIncomplete) return false;

      // 부서 필터
      if (
        filter.departments.length > 0 &&
        !filter.departments.includes(schedule.department)
      ) {
        return false;
      }

      return true;
    });
  }, [filter]);

  // 통계
  const stats = useMemo(() => {
    const total = schedules.length;
    const completed = schedules.filter((s) => s.isCompleted).length;
    const incomplete = total - completed;
    const completionRate = Math.round((completed / total) * 100);
    return { total, completed, incomplete, completionRate };
  }, []);

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 2, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950">
      {/* 헤더 */}
      <header className="border-b border-border/40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  골든래빗 일정 대시보드
                </h1>
                <p className="text-sm text-muted-foreground">
                  2025년 12월 업무 일정 관리
                </p>
              </div>
            </div>

            {/* 통계 뱃지 */}
            <div className="hidden md:flex items-center gap-3">
              <Badge
                variant="outline"
                className="px-3 py-1.5 text-sm font-medium"
              >
                전체 {stats.total}건
              </Badge>
              <Badge
                variant="outline"
                className="px-3 py-1.5 text-sm font-medium text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-950 dark:border-emerald-800"
              >
                완료 {stats.completed}건
              </Badge>
              <Badge
                variant="outline"
                className="px-3 py-1.5 text-sm font-medium text-amber-600 border-amber-200 bg-amber-50 dark:bg-amber-950 dark:border-amber-800"
              >
                미완료 {stats.incomplete}건
              </Badge>
              <div className="ml-2 px-3 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900">
                <span className="text-sm font-bold text-blue-700 dark:text-blue-300">
                  {stats.completionRate}% 완료
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 사이드바 - 필터 */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <FilterPanel filter={filter} onFilterChange={setFilter} />

              {/* 모바일 통계 */}
              <div className="md:hidden rounded-xl border border-border bg-card p-4 shadow-sm">
                <h3 className="font-semibold mb-3">일정 현황</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">전체</span>
                    <span className="font-medium">{stats.total}건</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-600">완료</span>
                    <span className="font-medium">{stats.completed}건</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-600">미완료</span>
                    <span className="font-medium">{stats.incomplete}건</span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all"
                        style={{ width: `${stats.completionRate}%` }}
                      />
                    </div>
                    <p className="text-center text-sm text-muted-foreground mt-1">
                      {stats.completionRate}% 완료
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* 메인 캘린더 */}
          <section className="lg:col-span-3">
            {/* 월 네비게이션 */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-foreground">
                {year}년 {month}월
              </h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={goToToday}>
                  오늘
                </Button>
                <Button variant="outline" size="icon" onClick={goToPrevMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={goToNextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* 필터 상태 표시 */}
            {(filter.departments.length > 0 ||
              !filter.showCompleted ||
              !filter.showIncomplete) && (
              <div className="mb-4 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  <span className="font-medium">필터 적용 중:</span>{" "}
                  {filteredSchedules.length}개 일정 표시 중
                </p>
              </div>
            )}

            {/* 캘린더 */}
            <CalendarView
              schedules={filteredSchedules}
              year={year}
              month={month}
            />
          </section>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="border-t border-border/40 bg-white/50 dark:bg-slate-900/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 골든래빗. 일정 대시보드
          </p>
        </div>
      </footer>
    </div>
  );
}
