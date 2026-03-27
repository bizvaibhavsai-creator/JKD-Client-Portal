"use client";

import {
  Users,
  Rocket,
  ClipboardCheck,
  BarChart3,
  Mail,
  CalendarCheck,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PipelineHeatmap } from "@/components/admin/pipeline-heatmap";

// Demo data
const DEMO_KPIS = {
  totalStudents: 200,
  activeCampaigns: 142,
  pendingAudits: 8,
  avgOpenRate: 58.3,
  avgReplyRate: 6.7,
  meetingsThisWeek: 34,
};

const DEMO_ACTIONS = [
  {
    id: 1,
    type: "audit",
    student: "Sarah Chen",
    initials: "SC",
    message: "Script audit submitted",
    time: "5 min ago",
  },
  {
    id: 2,
    type: "onboarding",
    student: "James Wilson",
    initials: "JW",
    message: "New onboarding form submitted",
    time: "12 min ago",
  },
  {
    id: 3,
    type: "stuck",
    student: "Maria Garcia",
    initials: "MG",
    message: "Stuck on Clay setup for 5 days",
    time: "1 hour ago",
  },
  {
    id: 4,
    type: "launch",
    student: "Alex Thompson",
    initials: "AT",
    message: "Campaign ready for launch review",
    time: "2 hours ago",
  },
  {
    id: 5,
    type: "audit",
    student: "David Kim",
    initials: "DK",
    message: "Offer audit submitted",
    time: "3 hours ago",
  },
];

function KpiCard({
  title,
  value,
  icon: Icon,
  accent,
}: {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}) {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: accent ? `${accent}15` : undefined, color: accent || undefined }}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-2xl font-semibold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{title}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function ActionTypeIcon({ type }: { type: string }) {
  switch (type) {
    case "audit":
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
          <ClipboardCheck className="h-3.5 w-3.5 text-purple-600" />
        </div>
      );
    case "onboarding":
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
          <Users className="h-3.5 w-3.5 text-primary" />
        </div>
      );
    case "stuck":
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
        </div>
      );
    case "launch":
      return (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E]/10">
          <Rocket className="h-3.5 w-3.5 text-[#22C55E]" />
        </div>
      );
    default:
      return null;
  }
}

export function AdminDashboardContent() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Total Students"
          value={DEMO_KPIS.totalStudents.toString()}
          icon={Users}
          accent="#4C6EF5"
        />
        <KpiCard
          title="Active Campaigns"
          value={DEMO_KPIS.activeCampaigns.toString()}
          icon={Rocket}
          accent="#22C55E"
        />
        <KpiCard
          title="Pending Audits"
          value={DEMO_KPIS.pendingAudits.toString()}
          icon={ClipboardCheck}
          accent="#8B5CF6"
        />
        <KpiCard
          title="Avg Open Rate"
          value={`${DEMO_KPIS.avgOpenRate}%`}
          icon={Mail}
          accent="#F59E0B"
        />
        <KpiCard
          title="Avg Reply Rate"
          value={`${DEMO_KPIS.avgReplyRate}%`}
          icon={BarChart3}
          accent="#EC4899"
        />
        <KpiCard
          title="Meetings This Week"
          value={DEMO_KPIS.meetingsThisWeek.toString()}
          icon={CalendarCheck}
          accent="#06B6D4"
        />
      </div>

      {/* Pipeline Heatmap + Action Queue */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pipeline Heatmap */}
        <Card className="border-border/50 shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Pipeline Overview</CardTitle>
              <CardDescription>
                Where every student is in the pipeline
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View All
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent>
            <PipelineHeatmap />
          </CardContent>
        </Card>

        {/* Action Queue */}
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Action Queue</CardTitle>
            <CardDescription>Items needing your attention</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-80">
              <div className="divide-y divide-border">
                {DEMO_ACTIONS.map((action) => (
                  <div
                    key={action.id}
                    className="flex items-center gap-3 px-6 py-3 transition-colors hover:bg-secondary/30 cursor-pointer"
                  >
                    <ActionTypeIcon type={action.type} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {action.student}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {action.message}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] text-muted-foreground">
                      {action.time}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
