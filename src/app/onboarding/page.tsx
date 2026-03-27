"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  User,
  Target,
  Mail,
  Link2,
  Variable,
  Send,
  Plus,
  Trash2,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  onboardingSchema,
  type OnboardingFormData,
  COMMON_VARIABLES,
  NICHE_OPTIONS,
} from "@/lib/validations/onboarding";

const steps = [
  { id: 1, title: "Business Info", icon: Building2 },
  { id: 2, title: "Cold Email Script", icon: Mail },
  { id: 3, title: "LinkedIn Script", icon: Link2 },
  { id: 4, title: "Variables & Volume", icon: Variable },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const form = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      companyName: "",
      niche: "",
      personName: "",
      offer: "",
      coldEmailScript: {
        subjectLine: "",
        body: "",
        followUps: [],
      },
      linkedinScript: {
        connectionRequest: "",
        followUpMessages: [],
      },
      variablesNeeded: [],
      sendVolumeNeeded: 100,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = form;

  const emailFollowUps = useFieldArray({
    control: form.control,
    name: "coldEmailScript.followUps",
  });

  const linkedinFollowUps = useFieldArray({
    control: form.control,
    name: "linkedinScript.followUpMessages",
  });

  const selectedVariables = watch("variablesNeeded");

  async function onSubmit(data: OnboardingFormData) {
    setIsSubmitting(true);
    // TODO: POST to /api/onboarding
    console.log("Onboarding data:", data);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsComplete(true);
  }

  async function goNext() {
    let valid = false;
    if (currentStep === 1) {
      valid = await trigger(["companyName", "niche", "personName", "offer"]);
    } else if (currentStep === 2) {
      valid = await trigger(["coldEmailScript"]);
    } else if (currentStep === 3) {
      valid = true; // LinkedIn is optional
    }
    if (valid && currentStep < 4) setCurrentStep(currentStep + 1);
    if (currentStep === 4) handleSubmit(onSubmit)();
  }

  if (isComplete) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#22C55E]/10">
          <CheckCircle2 className="h-8 w-8 text-[#22C55E]" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">
          You&apos;re all set!
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Your onboarding form has been submitted. Our team will review your
          offer and scripts, and you&apos;ll see your pipeline progress on your
          dashboard.
        </p>
        <Button
          className="mt-8"
          onClick={() => (window.location.href = "/dashboard")}
        >
          Go to Dashboard
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Step Indicator */}
      <div className="mb-8 flex items-center justify-between">
        {steps.map((step, i) => (
          <div key={step.id} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                  currentStep > step.id
                    ? "bg-[#22C55E] text-white"
                    : currentStep === step.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  step.id
                )}
              </div>
              <span
                className={`hidden text-sm font-medium sm:block ${
                  currentStep === step.id
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step.title}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-3 h-px w-8 sm:w-16 ${
                  currentStep > step.id ? "bg-[#22C55E]" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Business Info */}
        {currentStep === 1 && (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Building2 className="h-5 w-5 text-primary" />
                Business Information
              </CardTitle>
              <CardDescription>
                Tell us about your business and the offer you want to promote
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company Name</Label>
                  <Input
                    id="companyName"
                    placeholder="Acme Corp"
                    {...register("companyName")}
                  />
                  {errors.companyName && (
                    <p className="text-xs text-destructive">
                      {errors.companyName.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="personName">Your Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="personName"
                      placeholder="John Doe"
                      className="pl-9"
                      {...register("personName")}
                    />
                  </div>
                  {errors.personName && (
                    <p className="text-xs text-destructive">
                      {errors.personName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="niche">Niche / Industry</Label>
                <Select
                  onValueChange={(val: string | null) => { if (val) setValue("niche", val); }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select your niche" />
                  </SelectTrigger>
                  <SelectContent>
                    {NICHE_OPTIONS.map((niche) => (
                      <SelectItem key={niche} value={niche}>
                        {niche}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.niche && (
                  <p className="text-xs text-destructive">
                    {errors.niche.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="offer">
                  <span className="flex items-center gap-1.5">
                    <Target className="h-3.5 w-3.5" />
                    Your Offer
                  </span>
                </Label>
                <Textarea
                  id="offer"
                  placeholder="Describe what you're selling, who it's for, the value proposition, pricing, and any case studies or proof points..."
                  rows={5}
                  {...register("offer")}
                />
                {errors.offer && (
                  <p className="text-xs text-destructive">
                    {errors.offer.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Cold Email Script */}
        {currentStep === 2 && (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Mail className="h-5 w-5 text-primary" />
                Cold Email Script
              </CardTitle>
              <CardDescription>
                Write your initial email and any follow-up sequences. Use
                variables like {"{{first_name}}"} for personalization.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Subject Line</Label>
                <Input
                  placeholder='e.g., "Quick question, {{first_name}}"'
                  {...register("coldEmailScript.subjectLine")}
                />
                {errors.coldEmailScript?.subjectLine && (
                  <p className="text-xs text-destructive">
                    {errors.coldEmailScript.subjectLine.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Email Body</Label>
                <Textarea
                  placeholder={`Hi {{first_name}},\n\nI noticed {{company_name}} is...\n\nWould you be open to a quick chat?\n\nBest,\n[Your Name]`}
                  rows={8}
                  className="font-mono text-sm"
                  {...register("coldEmailScript.body")}
                />
                {errors.coldEmailScript?.body && (
                  <p className="text-xs text-destructive">
                    {errors.coldEmailScript.body.message}
                  </p>
                )}
              </div>

              <Separator />

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Label>Follow-up Emails</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      emailFollowUps.append({
                        subjectLine: "",
                        body: "",
                        delayDays: 3,
                      })
                    }
                  >
                    <Plus className="mr-1 h-3.5 w-3.5" />
                    Add Follow-up
                  </Button>
                </div>

                {emailFollowUps.fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="mb-4 rounded-lg border border-border bg-secondary/30 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Follow-up #{index + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">
                          Delay:
                        </Label>
                        <Input
                          type="number"
                          className="w-16 h-7 text-xs"
                          {...register(
                            `coldEmailScript.followUps.${index}.delayDays`,
                            { valueAsNumber: true }
                          )}
                        />
                        <span className="text-xs text-muted-foreground">
                          days
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => emailFollowUps.remove(index)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                    <Input
                      placeholder="Subject line (leave empty to keep same thread)"
                      className="mb-2"
                      {...register(
                        `coldEmailScript.followUps.${index}.subjectLine`
                      )}
                    />
                    <Textarea
                      placeholder="Follow-up email body..."
                      rows={4}
                      className="font-mono text-sm"
                      {...register(
                        `coldEmailScript.followUps.${index}.body`
                      )}
                    />
                  </div>
                ))}

                {emailFollowUps.fields.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No follow-ups yet. Click &quot;Add Follow-up&quot; to create
                    a sequence.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: LinkedIn Script */}
        {currentStep === 3 && (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Link2 className="h-5 w-5 text-primary" />
                LinkedIn Script
                <Badge variant="secondary" className="text-xs">
                  Optional
                </Badge>
              </CardTitle>
              <CardDescription>
                Add your LinkedIn outreach scripts if you&apos;re running
                LinkedIn alongside cold email
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Connection Request Message</Label>
                <Textarea
                  placeholder="Hi {{first_name}}, I came across your profile and thought we might be able to help each other..."
                  rows={3}
                  className="font-mono text-sm"
                  {...register("linkedinScript.connectionRequest")}
                  maxLength={300}
                />
                <p className="text-xs text-muted-foreground">
                  Max 300 characters for LinkedIn connection requests
                </p>
              </div>

              <Separator />

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <Label>Follow-up Messages</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      linkedinFollowUps.append({
                        message: "",
                        delayDays: 3,
                      })
                    }
                  >
                    <Plus className="mr-1 h-3.5 w-3.5" />
                    Add Message
                  </Button>
                </div>

                {linkedinFollowUps.fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="mb-4 rounded-lg border border-border bg-secondary/30 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Message #{index + 1}
                      </span>
                      <div className="flex items-center gap-2">
                        <Label className="text-xs text-muted-foreground">
                          Delay:
                        </Label>
                        <Input
                          type="number"
                          className="w-16 h-7 text-xs"
                          {...register(
                            `linkedinScript.followUpMessages.${index}.delayDays`,
                            { valueAsNumber: true }
                          )}
                        />
                        <span className="text-xs text-muted-foreground">
                          days
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => linkedinFollowUps.remove(index)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                    <Textarea
                      placeholder="LinkedIn message..."
                      rows={3}
                      className="font-mono text-sm"
                      {...register(
                        `linkedinScript.followUpMessages.${index}.message`
                      )}
                    />
                  </div>
                ))}

                {linkedinFollowUps.fields.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No follow-up messages yet.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Variables & Volume */}
        {currentStep === 4 && (
          <Card className="border-border/50 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Variable className="h-5 w-5 text-primary" />
                Variables & Send Volume
              </CardTitle>
              <CardDescription>
                Select the personalization variables you need and your target
                daily send volume
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Personalization Variables Needed</Label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {COMMON_VARIABLES.map((variable) => (
                    <label
                      key={variable}
                      className="flex cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2.5 transition-colors hover:bg-secondary/50 has-[:checked]:border-primary has-[:checked]:bg-accent"
                    >
                      <Checkbox
                        checked={selectedVariables?.includes(variable)}
                        onCheckedChange={(checked) => {
                          const current = selectedVariables || [];
                          if (checked) {
                            setValue("variablesNeeded", [
                              ...current,
                              variable,
                            ]);
                          } else {
                            setValue(
                              "variablesNeeded",
                              current.filter((v) => v !== variable)
                            );
                          }
                        }}
                      />
                      <span className="font-mono text-xs">{variable}</span>
                    </label>
                  ))}
                </div>
                {errors.variablesNeeded && (
                  <p className="text-xs text-destructive">
                    {errors.variablesNeeded.message}
                  </p>
                )}
              </div>

              <Separator />

              <div className="space-y-3">
                <Label htmlFor="sendVolume">
                  <span className="flex items-center gap-1.5">
                    <Send className="h-3.5 w-3.5" />
                    Daily Send Volume Target
                  </span>
                </Label>
                <Input
                  id="sendVolume"
                  type="number"
                  placeholder="100"
                  {...register("sendVolumeNeeded", { valueAsNumber: true })}
                />
                {errors.sendVolumeNeeded && (
                  <p className="text-xs text-destructive">
                    {errors.sendVolumeNeeded.message}
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  This determines how many domains and inboxes we&apos;ll set up
                  for you. Each inbox sends ~30 emails/day.
                </p>

                {watch("sendVolumeNeeded") > 0 && (
                  <div className="rounded-lg bg-accent/50 p-3">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">Estimated setup:</span>{" "}
                      ~{Math.ceil(watch("sendVolumeNeeded") / 30)} inboxes
                      across ~
                      {Math.ceil(watch("sendVolumeNeeded") / 30 / 3)} domains
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
          >
            Back
          </Button>
          <Button type="button" onClick={goNext} disabled={isSubmitting}>
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Submitting...
              </span>
            ) : currentStep === 4 ? (
              <span className="flex items-center gap-2">
                Submit Onboarding
                <CheckCircle2 className="h-4 w-4" />
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Continue
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
