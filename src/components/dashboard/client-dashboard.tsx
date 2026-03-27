"use client";

import {
  Mail,
  MousePointerClick,
  MessageSquare,
  CalendarCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PipelineTracker } from "@/components/pipeline/pipeline-tracker";

// Demo data — will be replaced with real data from Supabase
const DEMO_METRICS = {
  emailsSent: 1247,
  openRate: 62.4,
  replyRate: 8.3,
  meetingsBooked: 12,
};

const DEMO_PIPELINE = {
  currentStep: 6,
  completedSteps: [1, 2, 3, 4, 5],
  warmupStartDate: "2026-03-15",
};

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: { value: string; positive: boolean };
}) {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">
              {value}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Icon className="h-5 w-5 text-primary" />
          </div>
        </div>
        {trend && (
          <div className="mt-2">
            <Badge
              variant="secondary"
              className={`text-xs ${
                trend.positive
                  ? "bg-[#22C55E]/10 text-[#22C55E]"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {trend.positive ? "+" : ""}
              {trend.value}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ClientDashboardContent() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Emails Sent"
          value={DEMO_METRICS.emailsSent.toLocaleString()}
          subtitle="Total emails sent"
          icon={Mail}
          trend={{ value: "12% this week", positive: true }}
        />
        <KpiCard
          title="Open Rate"
          value={`${DEMO_METRICS.openRate}%`}
          subtitle="Unique opens"
          icon={MousePointerClick}
          trend={{ value: "3.2%", positive: true }}
        />
        <KpiCard
          title="Reply Rate"
          value={`${DEMO_METRICS.replyRate}%`}
          subtitle="Total replies"
          icon={MessageSquare}
          trend={{ value: "1.1%", positive: true }}
        />
        <KpiCard
          title="Meetings Booked"
          value={DEMO_METRICS.meetingsBooked.toString()}
          subtitle="This month"
          icon={CalendarCheck}
          trend={{ value: "4 this week", positive: true }}
        />
      </div>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pipeline Tracker */}
        <Card className="border-border/50 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Campaign Pipeline</CardTitle>
            <CardDescription>
              Your campaign progress — we handle most steps automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PipelineTracker
              currentStep={DEMO_PIPELINE.currentStep}
              completedSteps={DEMO_PIPELINE.completedSteps}
              warmupStartDate={DEMO_PIPELINE.warmupStartDate}
            />
          </CardContent>
        </Card>

        {/* Campaign Info */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Campaign Details</CardTitle>
            <CardDescription>Your active campaign info</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground">Company</p>
              <p className="text-sm font-medium">Acme Corp</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Niche</p>
              <p className="text-sm font-medium">SaaS</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Send Volume</p>
              <p className="text-sm font-medium">200 emails/day</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Inboxes</p>
              <p className="text-sm font-medium">7 active</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Status</p>
              <Badge className="bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10">
                Active
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
