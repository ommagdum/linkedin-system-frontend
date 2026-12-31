import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MetaLine } from "@/components/shared/MetaLine";

function getChecklist(user) {
    if (!user) return [];

    const skillsCount = Array.isArray(user.skills)
        ? user.skills.length
        : typeof user.skills === "string"
            ? user.skills.split(",").map((s) => s.trim()).filter(Boolean).length
            : 0;

    return [
        { key: "photo", label: "Add a profile photo", done: Boolean(user.profilePhotoUrl) },
        { key: "headline", label: "Add a headline", done: Boolean(user.headline?.trim()) },
        { key: "about", label: "Write your about section", done: Boolean(user.about?.trim()) },
        { key: "skills", label: "Add at least 3 skills", done: skillsCount >= 3 },
    ];
}

export function ProfileCompletenessCard({ user, onEditClick }) {
    const items = getChecklist(user);
    if (!items.length) return null;

    const completed = items.filter((item) => item.done).length;
    const total = items.length;

    // Hide card entirely once profile is complete
    if (completed === total) return null;

    const nextMissing = items.find((item) => !item.done);
    const percent = Math.round((completed / total) * 100);

    return (
        <Card>
            <CardHeader className="gap-1.5">
                <MetaLine items={[`${completed} of ${total} complete`]} />
                <CardTitle>Complete your profile</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">
                {/* Progress bar using tokens only */}
                <div
                    role="progressbar"
                    aria-valuenow={percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Profile completeness"
                    className="h-1.5 w-full overflow-hidden rounded-full bg-surface-pressed"
                >
                    <div
                        className="h-full rounded-full bg-ember transition-all duration-200"
                        style={{ width: `${percent}%` }}
                    />
                </div>

                {nextMissing && (
                    <button
                        type="button"
                        onClick={onEditClick}
                        className="flex w-full items-center justify-between rounded-xl border border-border-hairline bg-surface px-3 py-2 text-left text-sm font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-pressed"
                    >
                        <span>{nextMissing.label}</span>
                        <ArrowRight className="size-4 shrink-0 text-ember-text" aria-hidden="true" />
                    </button>
                )}
            </CardContent>
        </Card>
    );
}