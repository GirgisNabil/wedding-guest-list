import { useState } from "react";
import { ChevronDown, Users } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { GuestCard } from "@/components/GuestCard";
import type { GuestGroup } from "@/lib/stats";
import type { Guest } from "@/types";

interface GroupSectionProps {
  group: GuestGroup;
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
}

export function GroupSection({ group, onEdit, onDelete }: GroupSectionProps) {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="space-y-2">
      <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-start">
        <div className="flex items-center gap-2">
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${
              open ? "" : "-rotate-90"
            }`}
          />
          <span className="font-bold text-foreground">{group.label}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="nums">{group.guests.length}</span>
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5">
            <Users className="h-3 w-3" />
            <span className="nums">{group.heads}</span>
          </span>
        </div>
      </CollapsibleTrigger>

      <CollapsibleContent className="space-y-2 overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
        {group.guests.map((guest) => (
          <GuestCard
            key={guest.id}
            guest={guest}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}
