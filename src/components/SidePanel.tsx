import { useMemo } from "react";
import { Users, UserRound } from "lucide-react";
import { GroupSection } from "@/components/GroupSection";
import { computeStats, groupGuests, type SideMeta } from "@/lib/stats";
import { t } from "@/lib/strings";
import type { Guest } from "@/types";

interface SidePanelProps {
  meta: SideMeta;
  guests: Guest[];
  hasAnyOnSide: boolean;
  searching: boolean;
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
}

export function SidePanel({
  meta,
  guests,
  hasAnyOnSide,
  searching,
  onEdit,
  onDelete,
}: SidePanelProps) {
  const stats = useMemo(() => computeStats(guests), [guests]);
  const groups = useMemo(() => groupGuests(guests), [guests]);

  return (
    <section className="space-y-3">
      {/* Side header with a quick stat */}
      <div
        className={`flex items-center justify-between rounded-2xl px-4 py-3 ${meta.bgSoftClass}`}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">{meta.emoji}</span>
          <span className={`text-lg font-extrabold ${meta.textClass}`}>
            {meta.label}
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm font-bold text-foreground">
          <span className="flex items-center gap-1">
            <UserRound className="h-4 w-4 opacity-70" />
            <span className="nums">{stats.guests}</span>
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4 opacity-70" />
            <span className="nums">{stats.heads}</span>
          </span>
        </div>
      </div>

      {/* Content */}
      {groups.length > 0 ? (
        <div className="space-y-4">
          {groups.map((group) => (
            <GroupSection
              key={group.key}
              group={group}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed py-10 text-center">
          {searching && hasAnyOnSide ? (
            <p className="text-sm text-muted-foreground">{t.tools.noResults}</p>
          ) : (
            <>
              <p className="font-bold text-foreground">{t.tools.empty}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t.tools.emptyHint}
              </p>
            </>
          )}
        </div>
      )}
    </section>
  );
}
