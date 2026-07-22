export type Side = "groom" | "bride";

export interface Guest {
  id: string;
  name: string;
  side: Side;
  group_name: string | null;
  party_size: number;
  created_at: string;
}

// Payload we send on insert — columns with DB defaults are optional
export type GuestInput = {
  id?: string;
  name: string;
  side: Side;
  group_name?: string | null;
  party_size?: number;
  created_at?: string;
};
