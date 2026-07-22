import { t } from "@/lib/strings";
import type { Guest, RsvpStatus, Side } from "@/types";

const RSVP_LABEL: Record<RsvpStatus, string> = {
  pending: t.rsvp.pending,
  yes: t.rsvp.yes,
  no: t.rsvp.no,
};

const SIDE_LABEL: Record<Side, string> = {
  groom: t.sides.groomShort,
  bride: t.sides.brideShort,
};

function escapeCell(value: unknown): string {
  const s = value == null ? "" : String(value);
  if (/[",\n]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export function buildCsv(guests: Guest[]): string {
  const headers = [
    t.csv.name,
    t.csv.side,
    t.csv.group,
    t.csv.partySize,
    t.csv.phone,
    t.csv.rsvp,
    t.csv.notes,
  ];

  const rows = guests.map((g) =>
    [
      g.name,
      SIDE_LABEL[g.side] ?? g.side,
      g.group_name ?? "",
      g.party_size ?? 1,
      g.phone ?? "",
      RSVP_LABEL[g.rsvp_status] ?? g.rsvp_status,
      g.notes ?? "",
    ]
      .map(escapeCell)
      .join(",")
  );

  return [headers.join(","), ...rows].join("\r\n");
}

export function downloadCsv(guests: Guest[], filename = "guest-list.csv"): void {
  const csv = buildCsv(guests);
  // BOM عشان الإكسل يقرا العربي صح
  const blob = new Blob(["﻿" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const link = document.createElement("a");
  const objectUrl = URL.createObjectURL(blob);
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
}
