import { Header } from "@/components/layout/header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BarChart3, Trophy, TrendingUp, TrendingDown } from "lucide-react";

const DEMO_LEADERBOARD = [
  { rank: 1, name: "Emily Davis", initials: "ED", meetings: 18, replyRate: 12.4 },
  { rank: 2, name: "Alex Thompson", initials: "AT", meetings: 15, replyRate: 11.2 },
  { rank: 3, name: "Mike Johnson", initials: "MJ", meetings: 12, replyRate: 9.8 },
  { rank: 4, name: "Sarah Chen", initials: "SC", meetings: 10, replyRate: 9.1 },
  { rank: 5, name: "Ryan Murphy", initials: "RM", meetings: 8, replyRate: 7.5 },
];

export default function AnalyticsPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Analytics" subtitle="Aggregate performance metrics" />
      <div className="flex-1 overflow-auto p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Aggregate stats */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="h-4.5 w-4.5 text-primary" />
                Overall Performance
              </CardTitle>
              <CardDescription>Across all active campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-border p-4 text-center">
                  <p className="text-2xl font-semibold text-foreground">
                    58.3%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Avg Open Rate
                  </p>
                  <div className="mt-1 flex items-center justify-center gap-1 text-[#22C55E]">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-[10px]">+2.1% vs last week</span>
                  </div>
                </div>
                <div className="rounded-lg border border-border p-4 text-center">
                  <p className="text-2xl font-semibold text-foreground">6.7%</p>
                  <p className="text-xs text-muted-foreground">
                    Avg Reply Rate
                  </p>
                  <div className="mt-1 flex items-center justify-center gap-1 text-[#22C55E]">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-[10px]">+0.4% vs last week</span>
                  </div>
                </div>
                <div className="rounded-lg border border-border p-4 text-center">
                  <p className="text-2xl font-semibold text-foreground">
                    24,580
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Total Emails Sent
                  </p>
                </div>
                <div className="rounded-lg border border-border p-4 text-center">
                  <p className="text-2xl font-semibold text-foreground">142</p>
                  <p className="text-xs text-muted-foreground">
                    Meetings Booked (MTD)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Trophy className="h-4.5 w-4.5 text-amber-500" />
                Student Leaderboard
              </CardTitle>
              <CardDescription>
                Top performers by meetings booked
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_LEADERBOARD.map((student) => (
                  <div
                    key={student.rank}
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/30"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        student.rank === 1
                          ? "bg-amber-100 text-amber-700"
                          : student.rank === 2
                            ? "bg-gray-200 text-gray-700"
                            : student.rank === 3
                              ? "bg-orange-100 text-orange-700"
                              : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {student.rank}
                    </span>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-semibold">
                        {student.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {student.replyRate}% reply rate
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary/10"
                    >
                      {student.meetings} meetings
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
