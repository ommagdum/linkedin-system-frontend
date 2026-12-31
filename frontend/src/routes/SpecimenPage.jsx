import { Inbox, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "@/app/themeProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { SkillChip } from "@/components/shared/SkillChip";
import { MetaLine } from "@/components/shared/MetaLine";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { ErrorState } from "@/components/shared/ErrorState";
import { Spinner } from "@/components/shared/Spinner";
import { ProfileCompletenessCard } from "@/features/users/components/ProfileCompletenessCard";
import { useAuth } from "@/features/auth/authContext";

export function SpecimenPage() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const { session, isAuthenticated, login, logout } = useAuth();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <PageHeader
        title="Ember Specimen"
        action={
          <div className="flex items-center gap-1.5">
            {["light", "dark", "system"].map((t) => (
              <Button
                key={t}
                size="sm"
                variant={theme === t ? "accent" : "outline"}
                onClick={() => setTheme(t)}
              >
                {t}
              </Button>
            ))}
          </div>
        }
      />

      <main className="mx-auto max-w-3xl space-y-8 px-6 py-8">
        <section className="max-w-sm space-y-3">
          <MetaLine items={["Preview", "Auth session"]} />
          <Card>
            <CardContent className="space-y-3 pt-4">
              <p className="text-sm text-body">
                Signed in: <span className="font-mono text-ink">{String(isAuthenticated)}</span>
              </p>
              {session && (
                <p className="text-sm text-body">
                  User: <span className="font-medium text-ink">{session.firstName} {session.lastName}</span>
                </p>
              )}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="accent"
                  onClick={() =>
                    login({
                      accessToken: "demo-token",
                      userId: "123e4567-e89b-12d3-a456-426614174000",
                      email: "om@example.com",
                      firstName: "Om",
                      lastName: "Magdum",
                    })
                  }
                >
                  Fake login
                </Button>
                <Button size="sm" variant="outline" onClick={logout}>
                  Logout
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
        <section className="max-w-sm  space-y-3">
          <MetaLine items={["Preview", "ProfileCompletenessCard"]} />
          <ProfileCompletenessCard user={{
            headline: "Backend Engineer",
            about: "Building distributed systems.",
            skills: ["Java"],
          }}
            onEditClick={() => toast("Opens edit profile dialog")} />
        </section>
        {/* Typography */}
        <section className="space-y-3">
          <MetaLine items={["Typography", `Active: ${resolvedTheme}`]} />
          <Card>
            <CardContent className="space-y-3 pt-4">
              <p className="font-serif italic text-[40px] leading-tight">
                Hero display — Instrument Serif italic
              </p>
              <p className="font-serif italic text-[32px] leading-tight">
                Section display — 32px italic
              </p>
              <p className="text-xl font-semibold">Page title — Geist 600 / 20px</p>
              <p className="text-base font-semibold">Card title — Geist 600 / 16px</p>
              <p className="text-base text-body">Body — Geist 400 / 16px</p>
              <p className="text-sm text-body">Body small — Geist 400 / 14px</p>
              <p className="text-xs text-muted-text">Caption — Geist 400 / 12px</p>
              <MetaLine items={["Likes • 54", "Comments • 8", "Joined Dec 2026"]} />
            </CardContent>
          </Card>
        </section>

        {/* Buttons, Badges & Toasts */}
        <section className="space-y-3">
          <MetaLine items={["Primitives", "Buttons · Badges · Toasts"]} />
          <Card elevated>
            <CardHeader>
              <CardTitle>Interactive controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button>Ink solid</Button>
                <Button variant="accent">Ember solid</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger-ghost">Delete</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success("Profile updated")}
                >
                  Success toast
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.error("Could not save post")}
                >
                  Error toast
                </Button>
                <Badge>Default</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Spinner />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Domain primitives */}
        <section className="space-y-3">
          <MetaLine items={["Domain primitives", "T3.6"]} />
          <Card>
            <CardContent className="space-y-6 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {[24, 32, 40, 48, 88].map((sz) => (
                  <UserAvatar key={sz} name="Om Magdum" size={sz} />
                ))}
              </div>
              <Separator />
              <div className="flex flex-wrap gap-2">
                <SkillChip label="React" icon={Sparkles} selected />
                <SkillChip label="Spring Boot" />
                <SkillChip label="Kafka" onRemove={() => toast("Removed Kafka")} />
                <SkillChip label="Elasticsearch" onClick={() => toast("Filtered by Elasticsearch")} />
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="spec-email">Email</Label>
                  <Input id="spec-email" placeholder="you@example.com" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="spec-bio">Bio</Label>
                  <Textarea id="spec-bio" placeholder="A short line about your work..." />
                </div>
              </div>
              <Separator />
              <Tabs defaultValue="people">
                <TabsList>
                  <TabsTrigger value="people">People</TabsTrigger>
                  <TabsTrigger value="skills">Skills</TabsTrigger>
                  <TabsTrigger value="posts">Posts</TabsTrigger>
                </TabsList>
                <TabsContent value="people" className="pt-3 text-body">
                  People results render here.
                </TabsContent>
                <TabsContent value="skills" className="pt-3 text-body">
                  Skill filter results render here.
                </TabsContent>
                <TabsContent value="posts" className="pt-3 text-body">
                  Post results render here.
                </TabsContent>
              </Tabs>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">Open dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                      16px radius, hairline border, shallow popover shadow.
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </section>

        {/* States */}
        <section className="space-y-3">
          <MetaLine items={["States", "Empty · Error"]} />
          <Card>
            <EmptyState
              icon={Inbox}
              title="Nothing here yet."
              description="Once your connections share posts, they will appear in this column."
              action={<Button variant="accent" size="sm">Explore people</Button>}
            />
            <Separator />
            <ErrorState
              message="Could not reach the API gateway."
              onRetry={() => toast("Retrying...")}
            />
          </Card>
        </section>
      </main>
    </div>
  );
}
