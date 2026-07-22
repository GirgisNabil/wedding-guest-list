import { useState } from "react";
import { Pencil, Trash2, Phone, StickyNote, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { t } from "@/lib/strings";
import type { Guest, RsvpStatus } from "@/types";

const RSVP_LABEL: Record<RsvpStatus, string> = {
  pending: t.rsvp.pending,
  yes: t.rsvp.yes,
  no: t.rsvp.no,
};

interface GuestCardProps {
  guest: Guest;
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
}

export function GuestCard({ guest, onEdit, onDelete }: GuestCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const party = guest.party_size || 1;

  return (
    <div className="flex items-start gap-3 rounded-xl border bg-card p-3 shadow-sm">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-bold text-foreground">{guest.name}</span>
          {party > 1 && (
            <Badge variant="secondary" className="nums">
              <Users className="h-3 w-3" />
              {party} {t.card.people}
            </Badge>
          )}
          <Badge variant={guest.rsvp_status}>
            {RSVP_LABEL[guest.rsvp_status]}
          </Badge>
        </div>

        {(guest.phone || guest.notes) && (
          <div className="mt-1.5 flex flex-col gap-1 text-sm text-muted-foreground">
            {guest.phone && (
              <a
                href={`tel:${guest.phone}`}
                className="flex items-center gap-1.5 hover:text-foreground"
                dir="ltr"
              >
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span className="nums">{guest.phone}</span>
              </a>
            )}
            {guest.notes && (
              <span className="flex items-start gap-1.5">
                <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {guest.notes}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 gap-1 no-print">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground"
          onClick={() => onEdit(guest)}
          aria-label={t.card.edit}
        >
          <Pencil className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
          onClick={() => setConfirmOpen(true)}
          aria-label={t.card.delete}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.del.title}</AlertDialogTitle>
            <AlertDialogDescription>
              <span className="font-bold text-foreground">{guest.name}</span>
              {" — "}
              {t.del.body}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogAction
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => onDelete(guest)}
            >
              {t.del.confirm}
            </AlertDialogAction>
            <AlertDialogCancel>{t.del.cancel}</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
