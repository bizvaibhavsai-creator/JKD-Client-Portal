import { Header } from "@/components/layout/header";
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
import { FileText, Eye, Clock } from "lucide-react";

const DEMO_SUBMISSIONS = [
  {
    id: "1",
    name: "James Wilson",
    initials: "JW",
    company: "Wilson & Co",
    niche: "Consulting",
    submittedAt: "2026-03-24T08:30:00",
    sendVolume: 150,
  },
  {
    id: "2",
    name: "Nina Patel",
    initials: "NP",
    company: "GrowthSync",
    niche: "SaaS",
    submittedAt: "2026-03-23T16:00:00",
    sendVolume: 300,
  },
];

export default function OnboardingQueuePage() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Onboarding Queue"
        subtitle="New form submissions to process"
      />
      <div className="flex-1 overflow-auto p-6">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4.5 w-4.5 text-primary" />
                  New Submissions
                </CardTitle>
                <CardDescription>
                  Review onboarding forms and start the pipeline
                </CardDescription>
              </div>
              <Badge variant="secondary" className="gap-1">
                <Clock className="h-3 w-3" />
                {DEMO_SUBMISSIONS.length} pending
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_SUBMISSIONS.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-secondary/30"
                >
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                        {sub.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{sub.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {sub.company} &middot; {sub.niche} &middot;{" "}
                        {sub.sendVolume} emails/day
                      </p>
                    </div>
                  </div>
                  <Button size="sm" className="gap-1.5">
                    <Eye className="h-3.5 w-3.5" />
                    Review
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
