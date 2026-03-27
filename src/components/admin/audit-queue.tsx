"use client";

import { Bot, CheckCircle2, XCircle, AlertTriangle, Clock, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DEMO_AUDITS = [
  {
    id: "1",
    student: "Sarah Chen",
    initials: "SC",
    company: "Acme Corp",
    type: "script",
    aiScore: "pass",
    aiConfidence: 92,
    submittedAt: "2026-03-24T10:30:00",
    status: "pending",
    summary: "Strong subject line, good personalization. CTA could be stronger.",
  },
  {
    id: "2",
    student: "David Kim",
    initials: "DK",
    company: "Kim Ventures",
    type: "offer",
    aiScore: "needs_revision",
    aiConfidence: 78,
    submittedAt: "2026-03-24T09:15:00",
    status: "pending",
    summary: "Value prop is unclear. Target audience too broad. Needs more specificity.",
  },
  {
    id: "3",
    student: "Alex Thompson",
    initials: "AT",
    company: "RevGrowth",
    type: "campaign",
    aiScore: "pass",
    aiConfidence: 95,
    submittedAt: "2026-03-23T16:45:00",
    status: "pending",
    summary: "Campaign setup looks good. Sending limits appropriate for inbox count.",
  },
  {
    id: "4",
    student: "Lisa Wang",
    initials: "LW",
    company: "Nexus AI",
    type: "script",
    aiScore: "fail",
    aiConfidence: 88,
    submittedAt: "2026-03-23T14:20:00",
    status: "pending",
    summary: "Script too long. No personalization variables used. Spam trigger words detected.",
  },
  {
    id: "5",
    student: "Emily Davis",
    initials: "ED",
    company: "CloseHQ",
    type: "script",
    aiScore: "pass",
    aiConfidence: 96,
    submittedAt: "2026-03-22T11:00:00",
    status: "approved",
    summary: "Excellent personalization. Clear CTA. Good follow-up sequence.",
  },
];

function getAiScoreBadge(score: string) {
  switch (score) {
    case "pass":
      return (
        <Badge className="bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10 gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Pass
        </Badge>
      );
    case "needs_revision":
      return (
        <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 gap-1">
          <AlertTriangle className="h-3 w-3" />
          Needs Revision
        </Badge>
      );
    case "fail":
      return (
        <Badge className="bg-destructive/10 text-destructive hover:bg-destructive/10 gap-1">
          <XCircle className="h-3 w-3" />
          Fail
        </Badge>
      );
    default:
      return null;
  }
}

function getTypeBadge(type: string) {
  const map: Record<string, string> = {
    script: "bg-primary/10 text-primary hover:bg-primary/10",
    offer: "bg-purple-100 text-purple-700 hover:bg-purple-100",
    campaign: "bg-cyan-100 text-cyan-700 hover:bg-cyan-100",
  };
  return (
    <Badge variant="secondary" className={`text-xs capitalize ${map[type] || ""}`}>
      {type}
    </Badge>
  );
}

function formatRelativeTime(dateStr: string) {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

function AuditTable({ audits }: { audits: typeof DEMO_AUDITS }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-6">Student</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>AI Assessment</TableHead>
          <TableHead>Confidence</TableHead>
          <TableHead>Summary</TableHead>
          <TableHead>Submitted</TableHead>
          <TableHead className="w-24"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {audits.map((audit) => (
          <TableRow key={audit.id} className="cursor-pointer">
            <TableCell className="pl-6">
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                    {audit.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{audit.student}</p>
                  <p className="text-xs text-muted-foreground">
                    {audit.company}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell>{getTypeBadge(audit.type)}</TableCell>
            <TableCell>{getAiScoreBadge(audit.aiScore)}</TableCell>
            <TableCell>
              <div className="flex items-center gap-1.5">
                <Bot className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-sm">{audit.aiConfidence}%</span>
              </div>
            </TableCell>
            <TableCell>
              <p className="max-w-xs truncate text-xs text-muted-foreground">
                {audit.summary}
              </p>
            </TableCell>
            <TableCell>
              <span className="text-xs text-muted-foreground">
                {formatRelativeTime(audit.submittedAt)}
              </span>
            </TableCell>
            <TableCell>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Eye className="h-3.5 w-3.5" />
                Review
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function AuditQueue() {
  const pendingAudits = DEMO_AUDITS.filter((a) => a.status === "pending");
  const completedAudits = DEMO_AUDITS.filter((a) => a.status !== "pending");

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bot className="h-4.5 w-4.5 text-primary" />
              AI Audit Reports
            </CardTitle>
            <CardDescription>
              Review AI-generated assessments and approve or send back for
              revision
            </CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Clock className="h-3 w-3" />
            {pendingAudits.length} pending
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Tabs defaultValue="pending">
          <div className="border-b border-border px-6">
            <TabsList className="h-10 bg-transparent p-0">
              <TabsTrigger
                value="pending"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
              >
                Pending ({pendingAudits.length})
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none"
              >
                Completed ({completedAudits.length})
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="pending" className="mt-0">
            <AuditTable audits={pendingAudits} />
          </TabsContent>
          <TabsContent value="completed" className="mt-0">
            <AuditTable audits={completedAudits} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
