"use client";

import {
  Bot,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Send,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Demo audit detail
const DEMO_AUDIT = {
  student: {
    name: "Sarah Chen",
    initials: "SC",
    company: "Acme Corp",
    niche: "SaaS",
  },
  type: "script" as const,
  aiScore: "pass",
  aiConfidence: 92,
  script: {
    subjectLine: "Quick question about {{company_name}}'s outbound strategy",
    body: `Hi {{first_name}},

I noticed {{company_name}} has been growing fast in the {{industry}} space — congrats on the momentum.

We help companies like yours book 15-30 qualified meetings per month through cold email, without hiring SDRs.

Would you be open to a quick 10-min call this week to see if it's a fit?

Best,
Sarah`,
  },
  aiReport: {
    overallScore: "pass" as const,
    sections: [
      {
        name: "Subject Line",
        score: "pass" as const,
        feedback:
          "Good personalization with {{company_name}}. Creates curiosity without being clickbait.",
      },
      {
        name: "Opening Line",
        score: "pass" as const,
        feedback:
          "Strong opening that shows research. The compliment feels genuine and relevant.",
      },
      {
        name: "Value Proposition",
        score: "pass" as const,
        feedback:
          "Clear and specific — '15-30 qualified meetings per month' is a concrete outcome.",
      },
      {
        name: "Call to Action",
        score: "needs_revision" as const,
        feedback:
          "CTA is good but could be more specific. Consider suggesting a specific time or using a calendar link.",
      },
      {
        name: "Personalization",
        score: "pass" as const,
        feedback:
          "Uses {{first_name}}, {{company_name}}, and {{industry}} variables. Good coverage.",
      },
      {
        name: "Tone & Compliance",
        score: "pass" as const,
        feedback:
          "Professional tone. No spam trigger words. Under 150 words. CAN-SPAM compliant.",
      },
    ],
  },
};

function getSectionIcon(score: string) {
  switch (score) {
    case "pass":
      return <CheckCircle2 className="h-4 w-4 text-[#22C55E]" />;
    case "needs_revision":
      return <AlertTriangle className="h-4 w-4 text-amber-500" />;
    case "fail":
      return <XCircle className="h-4 w-4 text-destructive" />;
    default:
      return null;
  }
}

export function AuditReview({ auditId }: { auditId: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Content being audited */}
      <div className="space-y-4">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                  {DEMO_AUDIT.student.initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-base">
                  {DEMO_AUDIT.student.name}
                </CardTitle>
                <CardDescription>
                  {DEMO_AUDIT.student.company} &middot;{" "}
                  {DEMO_AUDIT.student.niche}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Mail className="h-4 w-4 text-primary" />
              Cold Email Script
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">
                Subject Line
              </Label>
              <div className="mt-1 rounded-lg border border-border bg-secondary/30 px-4 py-2.5">
                <p className="text-sm font-medium">
                  {DEMO_AUDIT.script.subjectLine}
                </p>
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">
                Email Body
              </Label>
              <div className="mt-1 rounded-lg border border-border bg-secondary/30 px-4 py-3">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {DEMO_AUDIT.script.body}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right: AI Audit Report + CSM Actions */}
      <div className="space-y-4">
        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <Bot className="h-4.5 w-4.5 text-primary" />
                AI Audit Report
              </CardTitle>
              <Badge className="gap-1 bg-primary/10 text-primary hover:bg-primary/10">
                {DEMO_AUDIT.aiConfidence}% confidence
              </Badge>
            </div>
            <CardDescription>
              Automated assessment based on your playbook criteria
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {DEMO_AUDIT.aiReport.sections.map((section) => (
                <div
                  key={section.name}
                  className="rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {getSectionIcon(section.score)}
                    <span className="text-sm font-medium">{section.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                    {section.feedback}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">CSM Decision</CardTitle>
            <CardDescription>
              Review the AI assessment and make your decision
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Additional Notes (optional)</Label>
              <Textarea
                placeholder="Add any feedback or notes for the student..."
                rows={3}
              />
            </div>

            <Separator />

            <div className="flex gap-2">
              <Button className="flex-1 gap-2 bg-[#22C55E] hover:bg-[#22C55E]/90">
                <ThumbsUp className="h-4 w-4" />
                Approve
              </Button>
              <Button
                variant="outline"
                className="flex-1 gap-2 border-amber-300 text-amber-700 hover:bg-amber-50"
              >
                <RotateCcw className="h-4 w-4" />
                Request Revision
              </Button>
              <Button variant="destructive" className="flex-1 gap-2">
                <ThumbsDown className="h-4 w-4" />
                Reject
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
