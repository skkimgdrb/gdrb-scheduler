"use client";

import { FilterState } from "@/lib/types";
import { departments, dayColors } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { Filter, X, Check, Clock } from "lucide-react";

interface FilterPanelProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export function FilterPanel({ filter, onFilterChange }: FilterPanelProps) {
  const toggleDepartment = (dept: string) => {
    const newDepartments = filter.departments.includes(dept)
      ? filter.departments.filter((d) => d !== dept)
      : [...filter.departments, dept];
    onFilterChange({ ...filter, departments: newDepartments });
  };

  const clearFilters = () => {
    onFilterChange({
      departments: [],
      showCompleted: true,
      showIncomplete: true,
    });
  };

  const hasActiveFilters =
    filter.departments.length > 0 ||
    !filter.showCompleted ||
    !filter.showIncomplete;

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-semibold text-foreground">필터</h3>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4 mr-1" />
            초기화
          </Button>
        )}
      </div>

      {/* 상태 필터 */}
      <div className="mb-4">
        <p className="text-sm font-medium text-muted-foreground mb-2">
          진행 상태
        </p>
        <div className="flex gap-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filter.showCompleted}
              onCheckedChange={(checked) =>
                onFilterChange({ ...filter, showCompleted: !!checked })
              }
            />
            <span className="flex items-center gap-1 text-sm">
              <Check className="h-4 w-4 text-emerald-500" />
              완료
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filter.showIncomplete}
              onCheckedChange={(checked) =>
                onFilterChange({ ...filter, showIncomplete: !!checked })
              }
            />
            <span className="flex items-center gap-1 text-sm">
              <Clock className="h-4 w-4 text-amber-500" />
              미완료
            </span>
          </label>
        </div>
      </div>

      {/* 부서 필터 */}
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-2">
          담당 부서
        </p>
        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => {
            const isSelected = filter.departments.includes(dept);
            return (
              <Badge
                key={dept}
                variant={isSelected ? "default" : "outline"}
                className={cn(
                  "cursor-pointer transition-all hover:scale-105",
                  isSelected
                    ? "bg-blue-600 hover:bg-blue-700 text-white"
                    : "hover:bg-muted"
                )}
                onClick={() => toggleDepartment(dept)}
              >
                {dept}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
}

