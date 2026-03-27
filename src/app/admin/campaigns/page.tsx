import { Header } from "@/components/layout/header";
import { Badge } from "@/components/ui/badge";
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
import { Rocket } from "lucide-react";

const DEMO_CAMPAIGNS = [
  { id: "1", student: "Emily Davis", initials: "ED", company: "CloseHQ", status: "live", openRate: 68.9, replyRate: 10.4, sent: 3420 },
  { id: "2", student: "Mike Johnson", initials: "MJ", company: "TechBridge", status: "live", openRate: 55.2, replyRate: 7.8, sent: 2180 },
  { id: "3", student: "Alex Thompson", initials: "AT", company: "RevGrowth", status: "ready", openRate: 0, replyRate: 0, sent: 0 },
  { id: "4", student: "Ryan Murphy", initials: "RM", company: "Growth Labs", status: "warmup", openRate: 0, replyRate: 0, sent: 0 },
  { id: "5", student: "Lisa Wang", initials: "LW", company: "Nexus AI", status: "setup", openRate: 0, replyRate: 0, sent: 0 },
];

function getStatusBadge(status: string) {
  const map: Record<string, { label: string; className: string }> = {
    live: { label: "Live", className: "bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10" },
    ready: { label: "Ready to Launch", className: "bg-cyan-100 text-cyan-700 hover:bg-cyan-100" },
    warmup: { label: "Warmup", className: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
    setup: { label: "Setting Up", className: "bg-amber-100 text-amber-700 hover:bg-amber-100" },
    paused: { label: "Paused", className: "" },
  };
  const config = map[status] || { label: status, className: "" };
  return <Badge variant="secondary" className={config.className}>{config.label}</Badge>;
}

export default function CampaignsPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Campaigns" subtitle="All student campaigns" />
      <div className="flex-1 overflow-auto p-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Rocket className="h-4.5 w-4.5 text-primary" />
              All Campaigns
            </CardTitle>
            <CardDescription>
              {DEMO_CAMPAIGNS.length} campaigns across all students
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-6">Student</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Emails Sent</TableHead>
                  <TableHead>Open Rate</TableHead>
                  <TableHead>Reply Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DEMO_CAMPAIGNS.map((c) => (
                  <TableRow key={c.id} className="cursor-pointer">
                    <TableCell className="pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                            {c.initials}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{c.student}</p>
                          <p className="text-xs text-muted-foreground">
                            {c.company}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(c.status)}</TableCell>
                    <TableCell className="text-sm">
                      {c.sent > 0 ? c.sent.toLocaleString() : "—"}
                    </TableCell>
                    <TableCell className="text-sm">
                      {c.openRate > 0 ? `${c.openRate}%` : "—"}
                    </TableCell>
                    <TableCell className="text-sm">
                      {c.replyRate > 0 ? `${c.replyRate}%` : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
