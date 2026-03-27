import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookOpen, Upload, FileText, Trash2 } from "lucide-react";

const DEMO_PLAYBOOKS = [
  {
    id: "1",
    name: "Cold Email Script Audit Criteria",
    type: "script",
    uploadedAt: "2026-02-01",
    size: "2.4 MB",
    criteria: 12,
  },
  {
    id: "2",
    name: "Offer Positioning Guidelines",
    type: "offer",
    uploadedAt: "2026-02-01",
    size: "1.8 MB",
    criteria: 8,
  },
  {
    id: "3",
    name: "LinkedIn Outreach Best Practices",
    type: "linkedin",
    uploadedAt: "2026-02-15",
    size: "1.2 MB",
    criteria: 6,
  },
];

export default function PlaybooksPage() {
  return (
    <div className="flex h-full flex-col">
      <Header
        title="Audit Playbooks"
        subtitle="Manage the criteria used for AI auditing"
      />
      <div className="flex-1 overflow-auto p-6">
        <div className="space-y-6">
          {/* Upload area */}
          <Card className="border-2 border-dashed border-border/70 shadow-none">
            <CardContent className="flex flex-col items-center justify-center py-10">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Upload className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">
                Upload a Playbook PDF
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Drag and drop or click to upload. PDF format, max 10MB.
              </p>
              <Button variant="outline" size="sm" className="mt-4">
                Choose File
              </Button>
            </CardContent>
          </Card>

          {/* Existing playbooks */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4.5 w-4.5 text-primary" />
                Uploaded Playbooks
              </CardTitle>
              <CardDescription>
                These playbooks are used by the AI to audit student scripts and
                offers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_PLAYBOOKS.map((pb) => (
                  <div
                    key={pb.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{pb.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {pb.size} &middot; Uploaded {pb.uploadedAt} &middot;{" "}
                          {pb.criteria} criteria extracted
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="capitalize text-xs">
                        {pb.type}
                      </Badge>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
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
