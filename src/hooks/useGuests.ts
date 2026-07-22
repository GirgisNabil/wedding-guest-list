import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Guest, GuestInput } from "@/types";
import type {
  RealtimePostgresChangesPayload,
} from "@supabase/supabase-js";

// Normalize a name for comparison: collapse extra spaces and lowercase it
function normalizeName(name: string | null | undefined): string {
  return (name ?? "").trim().replace(/\s+/g, " ").toLowerCase();
}

export interface UseGuestsResult {
  guests: Guest[];
  loading: boolean;
  error: Error | null;
  addGuest: (guest: GuestInput) => Promise<Guest>;
  updateGuest: (id: string, patch: Partial<GuestInput>) => Promise<Guest>;
  deleteGuest: (id: string) => Promise<void>;
  restoreGuest: (guest: GuestInput) => Promise<Guest>;
  findDuplicate: (name: string, excludeId?: string | null) => Guest | null;
}

export function useGuests(): UseGuestsResult {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  // Live copy of the list so callbacks can read it without re-subscribing
  const guestsRef = useRef<Guest[]>([]);
  guestsRef.current = guests;

  // Initial load
  useEffect(() => {
    let active = true;
    (async () => {
      const { data, error } = await supabase
        .from("guests")
        .select("*")
        .order("created_at", { ascending: true });
      if (!active) return;
      if (error) {
        setError(new Error(error.message));
      } else {
        setGuests((data as Guest[]) ?? []);
      }
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Subscribe to realtime changes
  useEffect(() => {
    const channel = supabase
      .channel("guests-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "guests" },
        (payload: RealtimePostgresChangesPayload<Guest>) => {
          setGuests((prev) => {
            if (payload.eventType === "INSERT") {
              const row = payload.new;
              if (prev.some((g) => g.id === row.id)) return prev;
              return [...prev, row];
            }
            if (payload.eventType === "UPDATE") {
              const row = payload.new;
              return prev.map((g) => (g.id === row.id ? row : g));
            }
            if (payload.eventType === "DELETE") {
              const oldId = payload.old.id;
              return prev.filter((g) => g.id !== oldId);
            }
            return prev;
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addGuest = useCallback(async (guest: GuestInput): Promise<Guest> => {
    // Optimistic-ish: add locally after the server confirms
    const { data, error } = await supabase
      .from("guests")
      .insert(guest)
      .select()
      .single();
    if (error) throw new Error(error.message);
    const row = data as Guest;
    setGuests((prev) =>
      prev.some((g) => g.id === row.id) ? prev : [...prev, row]
    );
    return row;
  }, []);

  const updateGuest = useCallback(
    async (id: string, patch: Partial<GuestInput>): Promise<Guest> => {
      const { data, error } = await supabase
        .from("guests")
        .update(patch)
        .eq("id", id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      const row = data as Guest;
      setGuests((prev) => prev.map((g) => (g.id === id ? row : g)));
      return row;
    },
    []
  );

  const deleteGuest = useCallback(async (id: string): Promise<void> => {
    setGuests((prev) => prev.filter((g) => g.id !== id));
    const { error } = await supabase.from("guests").delete().eq("id", id);
    if (error) throw new Error(error.message);
  }, []);

  // Re-insert (undo delete) with the same id so it syncs across devices
  const restoreGuest = useCallback(
    async (guest: GuestInput): Promise<Guest> => {
      const { data, error } = await supabase
        .from("guests")
        .insert(guest)
        .select()
        .single();
      if (error) throw new Error(error.message);
      const row = data as Guest;
      setGuests((prev) =>
        prev.some((g) => g.id === row.id) ? prev : [...prev, row]
      );
      return row;
    },
    []
  );

  // Find a guest with the same name anywhere in the list (both sides),
  // optionally excluding a given id (used while editing)
  const findDuplicate = useCallback(
    (name: string, excludeId: string | null = null): Guest | null => {
      const target = normalizeName(name);
      if (!target) return null;
      return (
        guestsRef.current.find(
          (g) => g.id !== excludeId && normalizeName(g.name) === target
        ) ?? null
      );
    },
    []
  );

  return {
    guests,
    loading,
    error,
    addGuest,
    updateGuest,
    deleteGuest,
    restoreGuest,
    findDuplicate,
  };
}
