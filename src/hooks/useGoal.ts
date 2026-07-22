import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const GOAL_KEY = "headcount_goal";

interface SettingsRow {
  key: string;
  value: string | null;
}

// The headcount goal is stored in the shared `settings` table so both people
// see the same value, and it syncs in realtime when either of them edits it.
export function useGoal(fallback: number) {
  const [goal, setGoalState] = useState<number>(fallback);

  function apply(value: string | null | undefined) {
    const n = Number(value);
    if (Number.isFinite(n) && n > 0) setGoalState(n);
  }

  // Initial read
  useEffect(() => {
    let active = true;
    (async () => {
      const { data } = await supabase
        .from("settings")
        .select("value")
        .eq("key", GOAL_KEY)
        .maybeSingle();
      if (active) apply(data?.value);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Realtime updates from the other device
  useEffect(() => {
    const channel = supabase
      .channel("settings-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "settings" },
        (payload) => {
          const row = payload.new as SettingsRow | undefined;
          if (row?.key === GOAL_KEY) apply(row.value);
        }
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const setGoal = useCallback(async (next: number) => {
    setGoalState(next); // optimistic
    await supabase
      .from("settings")
      .upsert({ key: GOAL_KEY, value: String(next) }, { onConflict: "key" });
  }, []);

  return { goal, setGoal };
}
