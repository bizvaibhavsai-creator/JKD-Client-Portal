"use client";

import {
  Mail,
  Building2,
  Calendar,
  MousePointerClick,
  MessageSquare,
  CalendarCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PipelineTracker } from "@/components/pipeline/pipeline-tracker";

const DEMO_STUDENT = {
  name: "Sarah Chen",
  initials: "SC",
  email: "sarah@acmecorp.com",
  company: "Acme Corp",
  niche: "SaaS",
  joinedDate: "2026-02-15",
  offer: "We help B2B SaaS companies book 15-30 qualified meetings per month through cold email outreach.",
  sendVolume: 200,
  currentStep: 4,
  completedSteps: [1, 2, 3],
  metrics: {
    emailsSent: 1247,
    openRate: 64.2,
    replyRate: 9.1,
    meetingsBooked: 12,
  },
};

export function StudentDetail({ studentId }: { studentId: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Left column */}
      <div className="space-y-4">
        {/* Student info card */}
        <Card className="border-border/50 shadow-sm">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                  {DEMO_STUDENT.initials}
                </AvatarFallback>
              </Avatar>
              <h3 className="mt-3 text-lg font-semibold">
                {DEMO_STUDENT.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {DEMO_STUDENT.email}
              </p>
              <div className="mt-3 flex gap-2">
                <Badge variant="secondary" className="gap-1">
                  <Building2 className="h-3 w-3" />
                  {DEMO_STUDENT.company}
                </Badge>
                <Badge variant="secondary">{DEMO_STUDENT.niche}</Badge>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Joined</span>
                <span className="font-medium">{DEMO_STUDENT.joinedDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Send Volume</span>
                <span className="font-medium">
                  {DEMO_STUDENT.sendVolume}/day
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pipeline Step</span>
                <span className="font-medium">
                  {DEMO_STUDENT.currentStep}/15
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button size="sm" className="flex-1">
                Manage Pipeline
              </Button>
              <Button size="sm" variant="outline" className="flex-1">
                View Campaign
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Metrics */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Metrics</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <Mail className="mx-auto h-4 w-4 text-primary mb-1" />
              <p className="text-lg font-semibold">
                {DEMO_STUDENT.metrics.emailsSent.toLocaleString()}
              </p>
              <p className="text-[10px] text-muted-foreground">Emails Sent</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <MousePointerClick className="mx-auto h-4 w-4 text-primary mb-1" />
              <p className="text-lg font-semibold">
                {DEMO_STUDENT.metrics.openRate}%
              </p>
              <p className="text-[10px] text-muted-foreground">Open Rate</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <MessageSquare className="mx-auto h-4 w-4 text-primary mb-1" />
              <p className="text-lg font-semibold">
                {DEMO_STUDENT.metrics.replyRate}%
              </p>
              <p className="text-[10px] text-muted-foreground">Reply Rate</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-3 text-center">
              <CalendarCheck className="mx-auto h-4 w-4 text-primary mb-1" />
              <p className="text-lg font-semibold">
                {DEMO_STUDENT.metrics.meetingsBooked}
              </p>
              <p className="text-[10px] text-muted-foreground">Meetings</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right column: Pipeline + Offer */}
      <div className="space-y-4 lg:col-span-2">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Pipeline Progress</CardTitle>
            <CardDescription>
              Current campaign pipeline for this student
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PipelineTracker
              currentStep={DEMO_STUDENT.currentStep}
              completedSteps={DEMO_STUDENT.completedSteps}
            />
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Offer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <p className="text-sm leading-relaxed">{DEMO_STUDENT.offer}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
