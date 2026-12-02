// Step 8: Upcoming matches grouped by league, each row with odds buttons
import type { Match, Outcome } from "../types";
import OddsButton from "./OddsButton";

interface Props {
  matches: Match[];
  isSelected: (matchId: string, outcome: Outcome) => boolean;
  onToggle: (match: Match, outcome: Outcome) => void;
}

export default function MatchList({ matches, isSelected, onToggle }: Props) {
  // Group matches by league name
  const byLeague = matches.reduce<Record<string, Match[]>>((groups, m) => {
    (groups[m.league] ??= []).push(m);
    return groups;
  }, {});

  if (matches.length === 0) {
    return (
      <p className="empty">
        No upcoming events for this sport. Pick another sport from the list.
      </p>
    );
  }

  return (
    <div className="match-list">
      {Object.entries(byLeague).map(([league, games]) => {
        const hasDraw = games.some((g) => g.odds.draw > 0);
        return (
          <section key={league} className="league">
            <header className="league__head">
              <h3>{league}</h3>
              <div
                className={
                  hasDraw ? "league__cols" : "league__cols league__cols--two"
                }
              >
                <span>1</span>
                {hasDraw && <span>X</span>}
                <span>2</span>
              </div>
            </header>
            {games.map((m) => (
              <div key={m.id} className="match-row">
                <span className="match-row__time">{m.kickoff}</span>
                <div className="match-row__teams">
                  <span>{m.home}</span>
                  <span>{m.away}</span>
                </div>
                <div
                  className={
                    hasDraw
                      ? "match-row__odds"
                      : "match-row__odds match-row__odds--two"
                  }
                >
                  <OddsButton
                    label="1"
                    price={m.odds.home}
                    selected={isSelected(m.id, "home")}
                    onToggle={() => onToggle(m, "home")}
                  />
                  {hasDraw && (
                    <OddsButton
                      label="X"
                      price={m.odds.draw}
                      selected={isSelected(m.id, "draw")}
                      onToggle={() => onToggle(m, "draw")}
                    />
                  )}
                  <OddsButton
                    label="2"
                    price={m.odds.away}
                    selected={isSelected(m.id, "away")}
                    onToggle={() => onToggle(m, "away")}
                  />
                </div>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
