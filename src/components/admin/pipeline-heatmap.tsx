"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PIPELINE_STEPS } from "@/lib/constants/pipeline-steps";

// Demo student data
const DEMO_STUDENTS = [
  { name: "Sarah Chen", initials: "SC", currentStep: 4, completedSteps: [1, 2, 3], status: "awaiting_audit" },
  { name: "James Wilson", initials: "JW", currentStep: 1, completedSteps: [], status: "new" },
  { name: "Maria Garcia", initials: "MG", currentStep: 8, completedSteps: [1, 2, 3, 4, 5, 6, 7], status: "stuck" },
  { name: "Alex Thompson", initials: "AT", currentStep: 13, completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], status: "ready_launch" },
  { name: "David Kim", initials: "DK", currentStep: 2, completedSteps: [1], status: "awaiting_audit" },
  { name: "Emily Davis", initials: "ED", currentStep: 15, completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], status: "live" },
  { name: "Ryan Murphy", initials: "RM", currentStep: 10, completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9], status: "warmup" },
  { name: "Lisa Wang", initials: "LW", currentStep: 6, completedSteps: [1, 2, 3, 4, 5], status: "in_progress" },
  { name: "Mike Johnson", initials: "MJ", currentStep: 15, completedSteps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], status: "live" },
  { name: "Ana Rodriguez", initials: "AR", currentStep: 3, completedSteps: [1, 2], status: "in_progress" },
];

function getCellColor(
  stepNum: number,
  currentStep: number,
  completedSteps: number[]
) {
  if (completedSteps.includes(stepNum)) return "bg-[#22C55E]/20";
  if (stepNum === currentStep) return "bg-primary/20";
  return "bg-secondary/50";
}

function getCellDot(
  stepNum: number,
  currentStep: number,
  completedSteps: number[]
) {
  if (completedSteps.includes(stepNum)) return "bg-[#22C55E]";
  if (stepNum === currentStep) return "bg-primary";
  return "bg-transparent";
}

function getStatusBadge(status: string) {
  switch (status) {
    case "live":
      return <Badge className="bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10 text-[10px] h-5">Live</Badge>;
    case "awaiting_audit":
      return <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100 text-[10px] h-5">Audit</Badge>;
    case "stuck":
      return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 text-[10px] h-5">Stuck</Badge>;
    case "warmup":
      return <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-[10px] h-5">Warmup</Badge>;
    case "ready_launch":
      return <Badge className="bg-cyan-100 text-cyan-700 hover:bg-cyan-100 text-[10px] h-5">Ready</Badge>;
    case "new":
      return <Badge variant="secondary" className="text-[10px] h-5">New</Badge>;
    default:
      return <Badge variant="secondary" className="text-[10px] h-5">Active</Badge>;
  }
}

export function PipelineHeatmap() {
  return (
    <ScrollArea className="w-full">
      <div className="min-w-[700px]">
        {/* Header row */}
        <div className="flex items-center gap-0 mb-2 pl-44">
          {PIPELINE_STEPS.map((step) => (
            <Tooltip key={step.step}>
              <TooltipTrigger>
                <div className="flex h-6 w-8 items-center justify-center">
                  <span className="text-[9px] font-medium text-muted-foreground">
                    {step.step}
                  </span>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs font-medium">{step.name}</p>
                <p className="text-[10px] text-muted-foreground">
                  {step.description}
                </p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Student rows */}
        <div className="space-y-1">
          {DEMO_STUDENTS.map((student) => (
            <div
              key={student.name}
              className="flex items-center gap-0 rounded-lg py-1.5 px-2 transition-colors hover:bg-secondary/30 cursor-pointer"
            >
              {/* Student info */}
              <div className="flex w-40 shrink-0 items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarFallback className="bg-primary/10 text-primary text-[9px] font-semibold">
                    {student.initials}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs font-medium text-foreground truncate">
                  {student.name}
                </span>
              </div>

              {/* Status badge */}
              <div className="w-16 shrink-0 flex justify-center">
                {getStatusBadge(student.status)}
              </div>

              {/* Heatmap cells */}
              <div className="flex items-center gap-0.5">
                {PIPELINE_STEPS.map((step) => (
                  <Tooltip key={step.step}>
                    <TooltipTrigger>
                      <div
                        className={cn(
                          "flex h-6 w-7 items-center justify-center rounded-sm transition-colors",
                          getCellColor(
                            step.step,
                            student.currentStep,
                            student.completedSteps
                          )
                        )}
                      >
                        <div
                          className={cn(
                            "h-2 w-2 rounded-full",
                            getCellDot(
                              step.step,
                              student.currentStep,
                              student.completedSteps
                            )
                          )}
                        />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p className="text-xs">
                        <span className="font-medium">{student.name}</span>
                        {" — "}
                        {step.name}
                        {" ("}
                        {student.completedSteps.includes(step.step)
                          ? "Complete"
                          : step.step === student.currentStep
                            ? "Current"
                            : "Upcoming"}
                        {")"}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
