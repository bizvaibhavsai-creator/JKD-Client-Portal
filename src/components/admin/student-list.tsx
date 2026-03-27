"use client";

import { useState } from "react";
import { Search, Filter, MoreHorizontal, ArrowUpDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { PIPELINE_STEPS } from "@/lib/constants/pipeline-steps";

const DEMO_STUDENTS = [
  {
    id: "1",
    name: "Sarah Chen",
    initials: "SC",
    email: "sarah@acmecorp.com",
    company: "Acme Corp",
    niche: "SaaS",
    currentStep: 4,
    totalSteps: 15,
    status: "awaiting_audit",
    joinedDate: "2026-02-15",
    openRate: 64.2,
    replyRate: 9.1,
  },
  {
    id: "2",
    name: "James Wilson",
    initials: "JW",
    email: "james@wilsonco.com",
    company: "Wilson & Co",
    niche: "Consulting",
    currentStep: 1,
    totalSteps: 15,
    status: "new",
    joinedDate: "2026-03-22",
    openRate: 0,
    replyRate: 0,
  },
  {
    id: "3",
    name: "Maria Garcia",
    initials: "MG",
    email: "maria@brightedge.io",
    company: "BrightEdge",
    niche: "Agency",
    currentStep: 8,
    totalSteps: 15,
    status: "stuck",
    joinedDate: "2026-01-10",
    openRate: 55.8,
    replyRate: 5.4,
  },
  {
    id: "4",
    name: "Alex Thompson",
    initials: "AT",
    email: "alex@revgrowth.com",
    company: "RevGrowth",
    niche: "Marketing",
    currentStep: 13,
    totalSteps: 15,
    status: "ready_launch",
    joinedDate: "2026-01-25",
    openRate: 71.3,
    replyRate: 12.1,
  },
  {
    id: "5",
    name: "Emily Davis",
    initials: "ED",
    email: "emily@closehq.com",
    company: "CloseHQ",
    niche: "Recruiting",
    currentStep: 15,
    totalSteps: 15,
    status: "live",
    joinedDate: "2025-12-05",
    openRate: 68.9,
    replyRate: 10.4,
  },
  {
    id: "6",
    name: "Ryan Murphy",
    initials: "RM",
    email: "ryan@growthlabs.co",
    company: "Growth Labs",
    niche: "E-commerce",
    currentStep: 10,
    totalSteps: 15,
    status: "warmup",
    joinedDate: "2026-02-01",
    openRate: 0,
    replyRate: 0,
  },
  {
    id: "7",
    name: "Lisa Wang",
    initials: "LW",
    email: "lisa@nexusai.com",
    company: "Nexus AI",
    niche: "SaaS",
    currentStep: 6,
    totalSteps: 15,
    status: "in_progress",
    joinedDate: "2026-02-10",
    openRate: 0,
    replyRate: 0,
  },
  {
    id: "8",
    name: "David Kim",
    initials: "DK",
    email: "david@kimventures.com",
    company: "Kim Ventures",
    niche: "Financial Services",
    currentStep: 2,
    totalSteps: 15,
    status: "awaiting_audit",
    joinedDate: "2026-03-18",
    openRate: 0,
    replyRate: 0,
  },
];

function getStatusBadge(status: string) {
  const map: Record<string, { label: string; className: string }> = {
    live: { label: "Live", className: "bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10" },
    awaiting_audit: { label: "Awaiting Audit", className: "bg-purple-100 text-purple-700 hover:bg-purple-100" },
    stuck: { label: "Stuck", className: "bg-amber-100 text-amber-700 hover:bg-amber-100" },
    warmup: { label: "Warmup", className: "bg-blue-100 text-blue-700 hover:bg-blue-100" },
    ready_launch: { label: "Ready to Launch", className: "bg-cyan-100 text-cyan-700 hover:bg-cyan-100" },
    new: { label: "New", className: "" },
    in_progress: { label: "In Progress", className: "bg-primary/10 text-primary hover:bg-primary/10" },
  };
  const config = map[status] || { label: status, className: "" };
  return (
    <Badge variant="secondary" className={`text-[10px] ${config.className}`}>
      {config.label}
    </Badge>
  );
}

export function StudentList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredStudents = DEMO_STUDENTS.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base">All Students</CardTitle>
            <CardDescription>
              {filteredStudents.length} student
              {filteredStudents.length !== 1 ? "s" : ""}
            </CardDescription>
          </div>
          <Button size="sm">
            Invite Student
          </Button>
        </div>

        {/* Filters */}
        <div className="flex gap-3 pt-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name, company, or email..."
              className="pl-9 bg-secondary/50 border-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={(val: string | null) => setStatusFilter(val ?? "all")}>
            <SelectTrigger className="w-44">
              <Filter className="mr-2 h-3.5 w-3.5" />
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="awaiting_audit">Awaiting Audit</SelectItem>
              <SelectItem value="warmup">Warmup</SelectItem>
              <SelectItem value="ready_launch">Ready to Launch</SelectItem>
              <SelectItem value="live">Live</SelectItem>
              <SelectItem value="stuck">Stuck</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Student</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Niche</TableHead>
              <TableHead>Pipeline</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Open Rate</TableHead>
              <TableHead>Reply Rate</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => {
              const stepName =
                PIPELINE_STEPS.find((s) => s.step === student.currentStep)
                  ?.name || "";
              const progress = Math.round(
                ((student.currentStep - 1) / (student.totalSteps - 1)) * 100
              );

              return (
                <TableRow
                  key={student.id}
                  className="cursor-pointer"
                >
                  <TableCell className="pl-6">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                          {student.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{student.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{student.company}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {student.niche}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="w-32">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] text-muted-foreground">
                          Step {student.currentStep}/15
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {progress}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                      <p className="mt-0.5 text-[10px] text-muted-foreground truncate">
                        {stepName}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(student.status)}</TableCell>
                  <TableCell className="text-sm">
                    {student.openRate > 0 ? `${student.openRate}%` : "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {student.replyRate > 0 ? `${student.replyRate}%` : "—"}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Manage Pipeline</DropdownMenuItem>
                        <DropdownMenuItem>View Campaign</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Deactivate
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
