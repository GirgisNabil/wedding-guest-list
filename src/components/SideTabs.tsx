import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SidePanel } from "@/components/SidePanel";
import { SIDE_META } from "@/lib/stats";
import type { Guest, Side } from "@/types";

interface SideTabsProps {
  groomGuests: Guest[];
  brideGuests: Guest[];
  hasAnyGroom: boolean;
  hasAnyBride: boolean;
  searching: boolean;
  activeSide: Side;
  onActiveSideChange: (side: Side) => void;
  onEdit: (guest: Guest) => void;
  onDelete: (guest: Guest) => void;
}

export function SideTabs({
  groomGuests,
  brideGuests,
  hasAnyGroom,
  hasAnyBride,
  searching,
  activeSide,
  onActiveSideChange,
  onEdit,
  onDelete,
}: SideTabsProps) {
  const groomPanel = (
    <SidePanel
      meta={SIDE_META.groom}
      guests={groomGuests}
      hasAnyOnSide={hasAnyGroom}
      searching={searching}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
  const bridePanel = (
    <SidePanel
      meta={SIDE_META.bride}
      guests={brideGuests}
      hasAnyOnSide={hasAnyBride}
      searching={searching}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );

  return (
    <>
      {/* Mobile: tabs */}
      <div className="md:hidden">
        <Tabs
          value={activeSide}
          onValueChange={(v) => onActiveSideChange(v as Side)}
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="groom">
              <span>{SIDE_META.groom.emoji}</span>
              {SIDE_META.groom.short}
            </TabsTrigger>
            <TabsTrigger value="bride">
              <span>{SIDE_META.bride.emoji}</span>
              {SIDE_META.bride.short}
            </TabsTrigger>
          </TabsList>
          <TabsContent value="groom">{groomPanel}</TabsContent>
          <TabsContent value="bride">{bridePanel}</TabsContent>
        </Tabs>
      </div>

      {/* Large screens: two columns side by side */}
      <div className="hidden gap-6 md:grid md:grid-cols-2">
        {groomPanel}
        {bridePanel}
      </div>
    </>
  );
}
