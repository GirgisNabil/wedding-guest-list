import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Heart, Plus, Download, Printer, Loader2 } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { PinGate } from "@/components/PinGate";
import { SummaryBar } from "@/components/SummaryBar";
import { SearchBar } from "@/components/SearchBar";
import { SideTabs } from "@/components/SideTabs";
import { GuestForm } from "@/components/GuestForm";
import { useGuests } from "@/hooks/useGuests";
import { downloadCsv } from "@/lib/csv";
import { t } from "@/lib/strings";
import type { Guest, GuestInput, Side } from "@/types";

const GOAL_KEY = "wgl:headcount-goal";
const UNLOCK_KEY = "wgl:unlocked";

function readInitialGoal(): number {
  const stored = localStorage.getItem(GOAL_KEY);
  if (stored) return Math.max(1, Number(stored) || 1);
  const fromEnv = Number(import.meta.env.VITE_HEADCOUNT_GOAL);
  return Number.isFinite(fromEnv) && fromEnv > 0 ? fromEnv : 150;
}

function normalize(s: string): string {
  return s.trim().replace(/\s+/g, " ").toLowerCase();
}

export default function App() {
  const [unlocked, setUnlocked] = useState(
    () => sessionStorage.getItem(UNLOCK_KEY) === "1"
  );
  const {
    guests,
    loading,
    error,
    addGuest,
    updateGuest,
    deleteGuest,
    restoreGuest,
    findDuplicate,
  } = useGuests();

  const [search, setSearch] = useState("");
  const [goal, setGoal] = useState<number>(readInitialGoal);
  const [activeSide, setActiveSide] = useState<Side>("groom");
  const [formOpen, setFormOpen] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);

  const query = normalize(search);
  const matches = (g: Guest) => !query || normalize(g.name).includes(query);

  const groomGuests = useMemo(
    () => guests.filter((g) => g.side === "groom" && matches(g)),
    [guests, query]
  );
  const brideGuests = useMemo(
    () => guests.filter((g) => g.side === "bride" && matches(g)),
    [guests, query]
  );

  const hasAnyGroom = guests.some((g) => g.side === "groom");
  const hasAnyBride = guests.some((g) => g.side === "bride");

  const existingGroups = useMemo(() => {
    const set = new Set<string>();
    for (const g of guests) {
      const name = (g.group_name ?? "").trim();
      if (name) set.add(name);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "ar"));
  }, [guests]);

  function handleUnlock() {
    sessionStorage.setItem(UNLOCK_KEY, "1");
    setUnlocked(true);
  }

  function handleGoalChange(next: number) {
    setGoal(next);
    localStorage.setItem(GOAL_KEY, String(next));
  }

  function handleAdd() {
    setEditingGuest(null);
    setFormOpen(true);
  }

  function handleEdit(guest: Guest) {
    setEditingGuest(guest);
    setFormOpen(true);
  }

  async function handleSubmit(values: GuestInput, id?: string) {
    try {
      if (id) await updateGuest(id, values);
      else await addGuest(values);
    } catch {
      toast.error(t.errorLoad);
    }
  }

  async function handleDelete(guest: Guest) {
    try {
      await deleteGuest(guest.id);
      toast(`${guest.name} ${t.del.toast}`, {
        action: {
          label: t.del.undo,
          onClick: () => {
            // نرجّعه بنفس بياناته ونفس الـ id
            void restoreGuest({
              id: guest.id,
              name: guest.name,
              side: guest.side,
              group_name: guest.group_name,
              party_size: guest.party_size,
              phone: guest.phone,
              rsvp_status: guest.rsvp_status,
              notes: guest.notes,
              created_at: guest.created_at,
            }).catch(() => toast.error(t.errorLoad));
          },
        },
        duration: 6000,
      });
    } catch {
      toast.error(t.errorLoad);
    }
  }

  if (!unlocked) {
    return (
      <>
        <PinGate onUnlock={handleUnlock} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-[100dvh] pb-28">
      {/* الهيدر */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur no-print">
        <div className="container space-y-3 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Heart className="h-5 w-5 fill-current" />
              </span>
              <div>
                <h1 className="text-lg font-extrabold leading-tight">
                  {t.appTitle}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {t.appSubtitle}
                </p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => downloadCsv(guests, "wedding-guests.csv")}
                aria-label={t.tools.export}
                disabled={guests.length === 0}
              >
                <Download className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => window.print()}
                aria-label={t.tools.print}
                disabled={guests.length === 0}
              >
                <Printer className="h-5 w-5" />
              </Button>
            </div>
          </div>
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </header>

      <main className="container space-y-4 py-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p>{t.loading}</p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
            <p className="font-bold text-destructive">{t.errorLoad}</p>
            <p className="mt-1 text-sm text-muted-foreground" dir="ltr">
              {error.message}
            </p>
          </div>
        ) : (
          <>
            <SummaryBar
              guests={guests}
              goal={goal}
              onGoalChange={handleGoalChange}
            />
            <SideTabs
              groomGuests={groomGuests}
              brideGuests={brideGuests}
              hasAnyGroom={hasAnyGroom}
              hasAnyBride={hasAnyBride}
              searching={query.length > 0}
              activeSide={activeSide}
              onActiveSideChange={setActiveSide}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </>
        )}
      </main>

      {/* زر الإضافة العائم */}
      <div className="fixed bottom-5 end-5 z-30 no-print">
        <Button
          size="lg"
          onClick={handleAdd}
          className="h-14 rounded-full px-6 shadow-lg shadow-primary/30"
        >
          <Plus className="h-5 w-5" />
          {t.form.addTitle}
        </Button>
      </div>

      <GuestForm
        open={formOpen}
        onOpenChange={setFormOpen}
        guest={editingGuest}
        defaultSide={activeSide}
        existingGroups={existingGroups}
        findDuplicate={findDuplicate}
        onSubmit={handleSubmit}
      />

      <Toaster />
    </div>
  );
}
