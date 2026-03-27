"use client";

import { cn } from "@/lib/utils";
import { PIPELINE_STEPS, type PipelineStepDef } from "@/lib/constants/pipeline-steps";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Circle, Bot } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface PipelineTrackerProps {
  currentStep: number;
  completedSteps: number[];
  warmupStartDate?: string;
  variant?: "vertical" | "compact";
}

function getStepStatus(
  step: PipelineStepDef,
  currentStep: number,
  completedSteps: number[]
): "completed" | "current" | "upcoming" {
  if (completedSteps.includes(step.step)) return "completed";
  if (step.step === currentStep) return "current";
  return "upcoming";
}

function getTypeLabel(type: PipelineStepDef["type"]) {
  switch (type) {
    case "auto":
      return "Automated";
    case "manual":
      return "Manual";
    case "ai":
      return "AI + CSM";
    case "timer":
      return "Timer";
    case "ongoing":
      return "Ongoing";
  }
}

function getTypeBadgeVariant(type: PipelineStepDef["type"]) {
  switch (type) {
    case "auto":
      return "default" as const;
    case "ai":
      return "default" as const;
    default:
      return "secondary" as const;
  }
}

function WarmupCountdown({ startDate }: { startDate: string }) {
  const start = new Date(startDate);
  const end = new Date(start.getTime() + 14 * 24 * 60 * 60 * 1000);
  const now = new Date();
  const daysLeft = Math.max(
    0,
    Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  );

  if (daysLeft === 0) return <span className="text-xs text-[#22C55E]">Complete</span>;
  return (
    <span className="text-xs text-muted-foreground">
      {daysLeft} day{daysLeft !== 1 ? "s" : ""} remaining
    </span>
  );
}

export function PipelineTracker({
  currentStep,
  completedSteps,
  warmupStartDate,
  variant = "vertical",
}: PipelineTrackerProps) {
  return (
    <div className={cn("space-y-1", variant === "compact" && "space-y-0.5")}>
      {PIPELINE_STEPS.map((step, index) => {
        const status = getStepStatus(step, currentStep, completedSteps);
        const Icon = step.icon;

        return (
          <div key={step.step} className="flex gap-3">
            {/* Timeline line + icon */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
                  status === "completed" &&
                    "bg-[#22C55E]/10 text-[#22C55E]",
                  status === "current" &&
                    "bg-primary/10 text-primary ring-2 ring-primary/20",
                  status === "upcoming" &&
                    "bg-secondary text-muted-foreground"
                )}
              >
                {status === "completed" ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : status === "current" ? (
                  step.type === "timer" ? (
                    <Clock className="h-4 w-4 animate-pulse" />
                  ) : step.type === "ai" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )
                ) : (
                  <Circle className="h-3.5 w-3.5" />
                )}
              </div>
              {index < PIPELINE_STEPS.length - 1 && (
                <div
                  className={cn(
                    "w-px flex-1 min-h-4",
                    status === "completed" ? "bg-[#22C55E]/30" : "bg-border"
                  )}
                />
              )}
            </div>

            {/* Content */}
            <div className={cn("pb-4", variant === "compact" && "pb-2")}>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "text-sm font-medium",
                    status === "completed" && "text-foreground",
                    status === "current" && "text-foreground",
                    status === "upcoming" && "text-muted-foreground"
                  )}
                >
                  {step.name}
                </span>
                <Tooltip>
                  <TooltipTrigger>
                    <Badge
                      variant={getTypeBadgeVariant(step.type)}
                      className={cn(
                        "h-5 text-[10px] px-1.5",
                        step.type === "ai" && "bg-purple-100 text-purple-700 hover:bg-purple-100",
                        step.type === "auto" && "bg-primary/10 text-primary hover:bg-primary/10"
                      )}
                    >
                      {getTypeLabel(step.type)}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">{step.description}</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              {variant !== "compact" && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {step.description}
                </p>
              )}

              {step.step === 10 &&
                status === "current" &&
                warmupStartDate && (
                  <div className="mt-1">
                    <WarmupCountdown startDate={warmupStartDate} />
                  </div>
                )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
