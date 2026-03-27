import {
  FileText,
  ClipboardCheck,
  Globe,
  Mail,
  Inbox,
  Rocket,
  Database,
  Settings,
  Palette,
  Timer,
  UserPlus,
  Sparkles,
  Shield,
  Play,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";

export interface PipelineStepDef {
  step: number;
  name: string;
  description: string;
  icon: LucideIcon;
  type: "auto" | "manual" | "ai" | "timer" | "ongoing";
}

export const PIPELINE_STEPS: PipelineStepDef[] = [
  {
    step: 1,
    name: "Form Submitted",
    description: "Onboarding form completed",
    icon: FileText,
    type: "auto",
  },
  {
    step: 2,
    name: "Offer & Script Audited",
    description: "AI audits, CSM confirms",
    icon: ClipboardCheck,
    type: "ai",
  },
  {
    step: 3,
    name: "Domains Purchased",
    description: "Domains auto-generated and purchased",
    icon: Globe,
    type: "manual",
  },
  {
    step: 4,
    name: "Instantly Account Created",
    description: "Instantly purchased and access given to JKD",
    icon: Mail,
    type: "manual",
  },
  {
    step: 5,
    name: "Inboxes Connected",
    description: "Premium inboxes purchased and added to Instantly",
    icon: Inbox,
    type: "manual",
  },
  {
    step: 6,
    name: "Campaign Created",
    description: "Instantly campaign created with script and variables",
    icon: Rocket,
    type: "auto",
  },
  {
    step: 7,
    name: "Clay Account Setup",
    description: "Clay account purchased, table generated",
    icon: Database,
    type: "manual",
  },
  {
    step: 8,
    name: "Clay Software Configured",
    description: "Necessary software purchased and added to columns",
    icon: Settings,
    type: "manual",
  },
  {
    step: 9,
    name: "Clay Personalization",
    description: "Personalization manually created by CSM",
    icon: Palette,
    type: "manual",
  },
  {
    step: 10,
    name: "Warmup Complete",
    description: "14-day inbox warmup period",
    icon: Timer,
    type: "timer",
  },
  {
    step: 11,
    name: "Leads Purchased",
    description: "Leads purchased and added to Clay",
    icon: UserPlus,
    type: "manual",
  },
  {
    step: 12,
    name: "Leads Enriched & Pushed",
    description: "Clay enriches leads and pushes to Instantly",
    icon: Sparkles,
    type: "auto",
  },
  {
    step: 13,
    name: "Campaign Audited",
    description: "CSM final review before launch",
    icon: Shield,
    type: "manual",
  },
  {
    step: 14,
    name: "Campaign Launched",
    description: "Campaign is live and sending",
    icon: Play,
    type: "manual",
  },
  {
    step: 15,
    name: "Reply Management",
    description: "Tracking and responding to leads",
    icon: MessageSquare,
    type: "ongoing",
  },
];
