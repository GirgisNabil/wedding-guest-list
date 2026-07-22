import { computeStats, groupGuests, SIDE_META } from "@/lib/stats";
import { t } from "@/lib/strings";
import type { Guest, Side } from "@/types";

const SIDES: Side[] = ["groom", "bride"];

function formatToday(): string {
  try {
    return new Intl.DateTimeFormat("ar-EG", { dateStyle: "long" }).format(
      new Date()
    );
  } catch {
    return "";
  }
}

// Print-only document, tailored for whoever prepares the invitation cards.
// Hidden on screen (see .print-doc in index.css); shown only when printing /
// saving as PDF. One row = one invitation card.
export function PrintView({ guests }: { guests: Guest[] }) {
  const overall = computeStats(guests);

  return (
    <div className="print-doc">
      <header className="print-head">
        <h1 className="print-title">{t.pdf.title}</h1>
        <p className="print-intro">{t.pdf.intro}</p>
        <p className="print-overall">
          {t.pdf.invitations}: <b>{overall.guests}</b>
          {"  •  "}
          {t.pdf.heads}: <b>{overall.heads}</b>
        </p>
      </header>

      {SIDES.map((side) => {
        const list = guests.filter((g) => g.side === side);
        if (list.length === 0) return null;
        const s = computeStats(list);
        const groups = groupGuests(list);
        let counter = 0;

        return (
          <section className="print-side" key={side}>
            <h2 className="print-side-title">
              <span>
                {SIDE_META[side].emoji} {SIDE_META[side].label}
              </span>
              <span className="print-side-tot">
                {t.pdf.invitations}: {s.guests}
                {"  •  "}
                {t.pdf.heads}: {s.heads}
              </span>
            </h2>

            {groups.map((group) => (
              <div className="print-group" key={group.key}>
                <h3 className="print-group-title">
                  {group.label}{" "}
                  <span>
                    ({group.guests.length} / {group.heads})
                  </span>
                </h3>
                <table className="print-table">
                  <thead>
                    <tr>
                      <th className="c-num">{t.pdf.colNum}</th>
                      <th>{t.pdf.colName}</th>
                      <th className="c-party">{t.pdf.colParty}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.guests.map((g) => {
                      counter += 1;
                      return (
                        <tr key={g.id}>
                          <td className="c-num">{counter}</td>
                          <td>{g.name}</td>
                          <td className="c-party">{g.party_size}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ))}
          </section>
        );
      })}

      <footer className="print-foot">
        {t.pdf.generatedAt} {formatToday()}
      </footer>
    </div>
  );
}
