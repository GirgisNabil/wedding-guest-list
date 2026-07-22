import { useMemo, useState } from "react";
import { Users, UserRound, Check, Pencil, Target } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { computeStats } from "@/lib/stats";
import { t } from "@/lib/strings";
import type { Guest } from "@/types";

interface SummaryBarProps {
  guests: Guest[];
  goal: number;
  onGoalChange: (goal: number) => void;
}

export function SummaryBar({ guests, goal, onGoalChange }: SummaryBarProps) {
  const stats = useMemo(() => computeStats(guests), [guests]);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(String(goal));

  const pct = goal > 0 ? Math.min(100, Math.round((stats.heads / goal) * 100)) : 0;
  const over = stats.heads > goal;
  const remaining = Math.abs(goal - stats.heads);

  function saveGoal() {
    const n = Math.max(1, Number(draft) || goal);
    onGoalChange(n);
    setEditing(false);
  }

  return (
    <div className="space-y-3 rounded-2xl border bg-card/70 p-4 shadow-sm backdrop-blur">
      {/* الأرقام الكبيرة */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 rounded-xl bg-muted/60 p-3">
          <UserRound className="h-5 w-5 text-primary" />
          <div>
            <div className="text-2xl font-extrabold leading-none nums">
              {stats.guests}
            </div>
            <div className="text-xs text-muted-foreground">
              {t.summary.guests}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-muted/60 p-3">
          <Users className="h-5 w-5 text-primary" />
          <div>
            <div className="text-2xl font-extrabold leading-none nums">
              {stats.heads}
            </div>
            <div className="text-xs text-muted-foreground">
              {t.summary.heads}
            </div>
          </div>
        </div>
      </div>

      {/* حالة الحضور */}
      <div className="flex flex-wrap gap-2">
        <Badge variant="yes" className="nums">
          {t.rsvp.yes}: {stats.rsvp.yes}
        </Badge>
        <Badge variant="pending" className="nums">
          {t.rsvp.pending}: {stats.rsvp.pending}
        </Badge>
        <Badge variant="no" className="nums">
          {t.rsvp.no}: {stats.rsvp.no}
        </Badge>
      </div>

      {/* شريط الهدف */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1.5 font-semibold text-foreground">
            <Target className="h-4 w-4 text-accent" />
            {t.summary.goal}
          </span>
          {editing ? (
            <div className="flex items-center gap-1">
              <Input
                type="number"
                min={1}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="h-8 w-20 nums text-center"
                autoFocus
                onKeyDown={(e) => e.key === "Enter" && saveGoal()}
              />
              <Button
                size="icon"
                className="h-8 w-8"
                onClick={saveGoal}
                aria-label={t.form.save}
              >
                <Check className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft(String(goal));
                setEditing(true);
              }}
              className="flex items-center gap-1 font-bold text-foreground hover:text-primary"
            >
              <span className="nums">
                {stats.heads} {t.summary.of} {goal}
              </span>
              <Pencil className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          )}
        </div>
        <Progress
          value={pct}
          indicatorClassName={over ? "bg-destructive" : "bg-accent"}
        />
        <p className="text-xs text-muted-foreground nums">
          {over
            ? `${t.summary.over}: ${remaining}`
            : `${t.summary.remaining}: ${remaining}`}
        </p>
      </div>
    </div>
  );
}
