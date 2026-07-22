import type { Guest, RsvpStatus, Side } from "@/types";
import { t } from "@/lib/strings";

export interface Stats {
  guests: number;
  heads: number;
  rsvp: Record<RsvpStatus, number>;
}

export function computeStats(guests: Guest[]): Stats {
  const stats: Stats = {
    guests: 0,
    heads: 0,
    rsvp: { yes: 0, no: 0, pending: 0 },
  };
  for (const g of guests) {
    stats.guests += 1;
    stats.heads += g.party_size || 1;
    stats.rsvp[g.rsvp_status] = (stats.rsvp[g.rsvp_status] ?? 0) + 1;
  }
  return stats;
}

export interface GuestGroup {
  key: string;
  label: string;
  guests: Guest[];
  heads: number;
}

// بيجمّع المعازيم حسب اسم المجموعة، مرتّبين أبجديًا، و"من غير مجموعة" في الآخر
export function groupGuests(guests: Guest[]): GuestGroup[] {
  const map = new Map<string, Guest[]>();
  for (const g of guests) {
    const key = (g.group_name ?? "").trim();
    const list = map.get(key);
    if (list) list.push(g);
    else map.set(key, [g]);
  }

  const groups: GuestGroup[] = Array.from(map.entries()).map(
    ([key, list]) => ({
      key: key || "__ungrouped__",
      label: key || t.groups.ungrouped,
      guests: list,
      heads: list.reduce((sum, g) => sum + (g.party_size || 1), 0),
    })
  );

  groups.sort((a, b) => {
    if (a.key === "__ungrouped__") return 1;
    if (b.key === "__ungrouped__") return -1;
    return a.label.localeCompare(b.label, "ar");
  });

  return groups;
}

export interface SideMeta {
  side: Side;
  label: string;
  short: string;
  emoji: string;
  textClass: string;
  bgSoftClass: string;
  ringClass: string;
  dotClass: string;
}

export const SIDE_META: Record<Side, SideMeta> = {
  groom: {
    side: "groom",
    label: t.sides.groom,
    short: t.sides.groomShort,
    emoji: "🤵",
    textClass: "text-groom",
    bgSoftClass: "bg-groom/10",
    ringClass: "ring-groom/30",
    dotClass: "bg-groom",
  },
  bride: {
    side: "bride",
    label: t.sides.bride,
    short: t.sides.brideShort,
    emoji: "👰",
    textClass: "text-bride",
    bgSoftClass: "bg-bride/10",
    ringClass: "ring-bride/30",
    dotClass: "bg-bride",
  },
};
