import { useEffect, useState, type FormEvent } from "react";
import { Minus, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { t } from "@/lib/strings";
import { SIDE_META } from "@/lib/stats";
import type { Guest, GuestInput, RsvpStatus, Side } from "@/types";

interface GuestFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  guest: Guest | null;
  defaultSide: Side;
  existingGroups: string[];
  findDuplicate: (name: string, excludeId?: string | null) => Guest | null;
  onSubmit: (values: GuestInput, id?: string) => Promise<void>;
}

interface FormState {
  name: string;
  side: Side;
  group_name: string;
  party_size: number;
  phone: string;
  rsvp_status: RsvpStatus;
  notes: string;
}

function emptyState(side: Side): FormState {
  return {
    name: "",
    side,
    group_name: "",
    party_size: 1,
    phone: "",
    rsvp_status: "pending",
    notes: "",
  };
}

export function GuestForm({
  open,
  onOpenChange,
  guest,
  defaultSide,
  existingGroups,
  findDuplicate,
  onSubmit,
}: GuestFormProps) {
  const isEdit = Boolean(guest);
  const [form, setForm] = useState<FormState>(emptyState(defaultSide));
  const [nameError, setNameError] = useState(false);
  const [duplicate, setDuplicate] = useState<Guest | null>(null);
  const [saving, setSaving] = useState(false);

  // نعيد ضبط الفورم كل ما نفتحه (سواء إضافة أو تعديل)
  useEffect(() => {
    if (!open) return;
    if (guest) {
      setForm({
        name: guest.name,
        side: guest.side,
        group_name: guest.group_name ?? "",
        party_size: guest.party_size ?? 1,
        phone: guest.phone ?? "",
        rsvp_status: guest.rsvp_status,
        notes: guest.notes ?? "",
      });
    } else {
      setForm(emptyState(defaultSide));
    }
    setNameError(false);
    setDuplicate(null);
  }, [open, guest, defaultSide]);

  function update<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  async function persist() {
    setSaving(true);
    try {
      const values: GuestInput = {
        name: form.name.trim(),
        side: form.side,
        group_name: form.group_name.trim() || null,
        party_size: Math.max(1, Number(form.party_size) || 1),
        phone: form.phone.trim() || null,
        rsvp_status: form.rsvp_status,
        notes: form.notes.trim() || null,
      };
      await onSubmit(values, guest?.id);
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) {
      setNameError(true);
      return;
    }
    // فحص التكرار عبر الناحيتين (مع استثناء نفس المعزوم وقت التعديل)
    const dup = findDuplicate(form.name, guest?.id ?? null);
    if (dup) {
      setDuplicate(dup);
      return;
    }
    void persist();
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="gap-4">
          <DialogHeader>
            <DialogTitle>
              {isEdit ? t.form.editTitle : t.form.addTitle}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* الاسم */}
            <div className="space-y-1.5">
              <Label htmlFor="guest-name">{t.form.name}</Label>
              <Input
                id="guest-name"
                value={form.name}
                onChange={(e) => {
                  update("name", e.target.value);
                  setNameError(false);
                }}
                placeholder={t.form.namePlaceholder}
                autoComplete="off"
                aria-invalid={nameError}
              />
              {nameError && (
                <p className="text-sm font-semibold text-destructive">
                  {t.form.nameRequired}
                </p>
              )}
            </div>

            {/* الناحية */}
            <div className="space-y-1.5">
              <Label>{t.form.side}</Label>
              <div className="grid grid-cols-2 gap-2">
                {(["groom", "bride"] as Side[]).map((s) => {
                  const meta = SIDE_META[s];
                  const active = form.side === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => update("side", s)}
                      className={`flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-3 text-sm font-bold transition-colors ${
                        active
                          ? `${meta.bgSoftClass} ${meta.textClass} border-current`
                          : "border-transparent bg-muted text-muted-foreground"
                      }`}
                    >
                      <span className="text-lg">{meta.emoji}</span>
                      {meta.short}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* المجموعة + عدد الأفراد */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="guest-group">{t.form.group}</Label>
                <Input
                  id="guest-group"
                  list="group-suggestions"
                  value={form.group_name}
                  onChange={(e) => update("group_name", e.target.value)}
                  placeholder={t.form.groupPlaceholder}
                  autoComplete="off"
                />
                <datalist id="group-suggestions">
                  {existingGroups.map((g) => (
                    <option key={g} value={g} />
                  ))}
                </datalist>
              </div>

              <div className="space-y-1.5">
                <Label>{t.form.partySize}</Label>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      update("party_size", Math.max(1, form.party_size - 1))
                    }
                    aria-label="-"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Input
                    type="number"
                    min={1}
                    value={form.party_size}
                    onChange={(e) =>
                      update("party_size", Math.max(1, Number(e.target.value)))
                    }
                    className="nums text-center"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() => update("party_size", form.party_size + 1)}
                    aria-label="+"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {t.form.partyHint}
                </p>
              </div>
            </div>

            {/* التليفون + الحضور */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="guest-phone">{t.form.phone}</Label>
                <Input
                  id="guest-phone"
                  type="tel"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder={t.form.phonePlaceholder}
                  className="nums"
                  autoComplete="off"
                />
              </div>

              <div className="space-y-1.5">
                <Label>{t.rsvp.label}</Label>
                <Select
                  value={form.rsvp_status}
                  onValueChange={(v) => update("rsvp_status", v as RsvpStatus)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">{t.rsvp.pending}</SelectItem>
                    <SelectItem value="yes">{t.rsvp.yes}</SelectItem>
                    <SelectItem value="no">{t.rsvp.no}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* ملاحظات */}
            <div className="space-y-1.5">
              <Label htmlFor="guest-notes">{t.form.notes}</Label>
              <Textarea
                id="guest-notes"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                placeholder={t.form.notesPlaceholder}
                rows={2}
              />
            </div>

            <DialogFooter className="gap-2 pt-2">
              <Button type="submit" disabled={saving} className="flex-1">
                {isEdit ? t.form.save : t.form.add}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                {t.form.cancel}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* تحذير التكرار */}
      <AlertDialog
        open={Boolean(duplicate)}
        onOpenChange={(o) => !o && setDuplicate(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.dup.title}</AlertDialogTitle>
            <AlertDialogDescription>{t.dup.body}</AlertDialogDescription>
          </AlertDialogHeader>

          {duplicate && (
            <div className="rounded-xl border bg-muted/50 p-3 text-sm">
              <div className="font-bold">{duplicate.name}</div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
                <span>
                  {t.dup.onSide}: {SIDE_META[duplicate.side].short}
                </span>
                {duplicate.group_name && (
                  <span>
                    {t.dup.group}: {duplicate.group_name}
                  </span>
                )}
                <span className="nums">
                  {t.dup.party}: {duplicate.party_size}
                </span>
              </div>
            </div>
          )}

          <AlertDialogFooter className="gap-2">
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                setDuplicate(null);
                void persist();
              }}
            >
              {t.dup.addAnyway}
            </AlertDialogAction>
            <AlertDialogCancel>{t.dup.cancel}</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
