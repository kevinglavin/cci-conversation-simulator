"use client";

import { CCI_PHASES } from "@/types";

interface ProgressBarProps {
  currentPhaseId: string;
}

export default function ProgressBar({ currentPhaseId }: ProgressBarProps) {
  const currentIndex = CCI_PHASES.findIndex((p) => p.id === currentPhaseId);

  return (
    <div className="bg-surface border-b border-border px-4 py-2.5 overflow-x-auto">
      <div className="max-w-3xl mx-auto flex items-center gap-1 sm:gap-2 min-w-max">
        {CCI_PHASES.map((phase, i) => {
          const isCompleted = i < currentIndex;
          const isActive = phase.id === currentPhaseId;

          return (
            <div key={phase.id} className="flex items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1.5">
                <div
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isCompleted
                      ? "bg-primary"
                      : isActive
                        ? "bg-primary ring-2 ring-primary/30"
                        : "bg-border"
                  }`}
                />
                <span
                  className={`text-xs whitespace-nowrap ${
                    isActive
                      ? "text-primary font-medium"
                      : isCompleted
                        ? "text-primary/60"
                        : "text-muted/50"
                  }`}
                >
                  {phase.label}
                </span>
              </div>
              {i < CCI_PHASES.length - 1 && (
                <div
                  className={`w-3 sm:w-6 h-px ${
                    isCompleted ? "bg-primary/40" : "bg-border"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
