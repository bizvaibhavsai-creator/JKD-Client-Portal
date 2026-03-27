import { Header } from "@/components/layout/header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  CheckCircle2,
  Rocket,
  ClipboardCheck,
  Mail,
  CheckCheck,
} from "lucide-react";

const DEMO_NOTIFICATIONS = [
  {
    id: "1",
    type: "audit_approved",
    title: "Script Audit Approved",
    message: "Your cold email script has been approved by the team. Moving to the next step.",
    time: "2 hours ago",
    read: false,
    icon: CheckCircle2,
    iconColor: "text-[#22C55E]",
    iconBg: "bg-[#22C55E]/10",
  },
  {
    id: "2",
    type: "pipeline_update",
    title: "Campaign Created in Instantly",
    message: "Your campaign has been automatically set up in Instantly with your approved script.",
    time: "5 hours ago",
    read: false,
    icon: Rocket,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    id: "3",
    type: "pipeline_update",
    title: "Inboxes Connected",
    message: "7 premium inboxes have been purchased and connected to your Instantly account.",
    time: "1 day ago",
    read: true,
    icon: Mail,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    id: "4",
    type: "audit_submitted",
    title: "Audit Submitted",
    message: "Your offer and script have been submitted for AI review.",
    time: "3 days ago",
    read: true,
    icon: ClipboardCheck,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-100",
  },
];

export default function NotificationsPage() {
  const unreadCount = DEMO_NOTIFICATIONS.filter((n) => !n.read).length;

  return (
    <div className="flex h-full flex-col">
      <Header title="Notifications" subtitle="Stay updated on your progress" />
      <div className="flex-1 overflow-auto p-6">
        <Card className="max-w-2xl border-border/50 shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Bell className="h-4.5 w-4.5 text-primary" />
                  Notifications
                </CardTitle>
                <CardDescription>
                  {unreadCount} unread notification
                  {unreadCount !== 1 ? "s" : ""}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-1.5">
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {DEMO_NOTIFICATIONS.map((notif) => {
                const Icon = notif.icon;
                return (
                  <div
                    key={notif.id}
                    className={`flex gap-3 px-6 py-4 transition-colors hover:bg-secondary/30 cursor-pointer ${
                      !notif.read ? "bg-accent/30" : ""
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${notif.iconBg}`}
                    >
                      <Icon className={`h-4 w-4 ${notif.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium">{notif.title}</p>
                        {!notif.read && (
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {notif.message}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {notif.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
