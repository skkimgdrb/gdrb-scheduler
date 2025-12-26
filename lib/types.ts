export interface Schedule {
  id: number;
  date: string; // "2025-12-01" 형식
  dayOfWeek: string; // "월요일", "화요일" 등
  time: string; // "10:00" 형식 또는 "종일"
  title: string; // 일정 내용
  department: string; // 담당 부서
  isCompleted: boolean; // 완료 여부
}

export type DayOfWeek = "월요일" | "화요일" | "수요일" | "목요일" | "금요일" | "토요일" | "일요일";

export interface FilterState {
  departments: string[];
  showCompleted: boolean;
  showIncomplete: boolean;
}

