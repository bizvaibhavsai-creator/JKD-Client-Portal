import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Copy, Plus, Settings, Link2, Trash2 } from "lucide-react";

const DEMO_INVITES = [
  { id: "1", email: "john@example.com", token: "abc123", status: "used", createdAt: "2026-03-20" },
  { id: "2", email: "jane@example.com", token: "def456", status: "pending", createdAt: "2026-03-23" },
  { id: "3", email: "", token: "ghi789", status: "pending", createdAt: "2026-03-24" },
];

export default function AdminSettingsPage() {
  return (
    <div className="flex h-full flex-col">
      <Header title="Settings" subtitle="Admin configuration" />
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-2xl space-y-6">
          {/* Invite management */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Link2 className="h-4.5 w-4.5 text-primary" />
                    Invite Management
                  </CardTitle>
                  <CardDescription>
                    Generate invite links for new students
                  </CardDescription>
                </div>
                <Button size="sm" className="gap-1.5">
                  <Plus className="h-3.5 w-3.5" />
                  Generate Invite
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {DEMO_INVITES.map((invite) => (
                  <div
                    key={invite.id}
                    className="flex items-center justify-between rounded-lg border border-border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div>
                        <p className="text-sm font-medium">
                          {invite.email || "No email specified"}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">
                          /signup?token={invite.token}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="secondary"
                        className={
                          invite.status === "used"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : "bg-amber-100 text-amber-700"
                        }
                      >
                        {invite.status}
                      </Badge>
                      {invite.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Copy className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* General settings */}
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Settings className="h-4.5 w-4.5 text-primary" />
                General Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Warmup Duration (days)</Label>
                <Input type="number" defaultValue={14} className="max-w-32" />
              </div>
              <div className="space-y-2">
                <Label>Default Send Volume per Inbox</Label>
                <Input type="number" defaultValue={30} className="max-w-32" />
              </div>
              <Button>Save Settings</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
