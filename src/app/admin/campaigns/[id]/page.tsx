import { Header } from "@/components/layout/header";

export const runtime = "edge";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Pause, Rocket } from "lucide-react";

export default async function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="flex h-full flex-col">
      <Header title="Campaign Detail" subtitle={`Campaign #${id}`} />
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-3xl space-y-6">
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Rocket className="h-4.5 w-4.5 text-primary" />
                    Campaign Controls
                  </CardTitle>
                  <CardDescription>
                    Manage campaign status in Instantly
                  </CardDescription>
                </div>
                <Badge className="bg-[#22C55E]/10 text-[#22C55E] hover:bg-[#22C55E]/10">
                  Active
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button className="gap-2 bg-[#22C55E] hover:bg-[#22C55E]/90">
                  <Play className="h-4 w-4" />
                  Launch Campaign
                </Button>
                <Button variant="outline" className="gap-2">
                  <Pause className="h-4 w-4" />
                  Pause Campaign
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
