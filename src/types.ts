export type Side = "groom" | "bride";
export type RsvpStatus = "pending" | "yes" | "no";

export interface Guest {
  id: string;
  name: string;
  side: Side;
  group_name: string | null;
  party_size: number;
  phone: string | null;
  rsvp_status: RsvpStatus;
  notes: string | null;
  created_at: string;
}

// اللي بنبعته لـ insert — الأعمدة اللي ليها default اختيارية
export type GuestInput = {
  id?: string;
  name: string;
  side: Side;
  group_name?: string | null;
  party_size?: number;
  phone?: string | null;
  rsvp_status?: RsvpStatus;
  notes?: string | null;
  created_at?: string;
};
