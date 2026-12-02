// Step 10: Wire everything together and hold the shared state
// import { useState } from "react";
// import SportsNav from "./components/SportsNav";
// import FeaturedMatch from "./components/FeaturedMatch";
// import MatchList from "./components/MatchList";
// import BetSlip from "./components/BetSlip";
// import { matches, sports } from "./data";
// import type { Match, Outcome, Selection } from "./types";
import { useState } from "react";
import NavBar from "./components/NavBar";
import type { Page } from "./components/NavBar";
import Button from "./components/Button";

const colors = ["primary", "secondary"] as const;
const variants = ["filled", "outlined", "text"] as const;
const sizes = ["medium", "large", "mobileLarge"] as const;
import "./App.css";

export default function App() {
  const [page, setPage] = useState<Page>("matches");
  // const [activeSport, setActiveSport] = useState("football");
  // const [selections, setSelections] = useState<Selection[]>([]);

  // const featured = matches.find((m) => m.live);
  // const upcoming = matches.filter((m) => m.sportId === activeSport && !m.live);

  // const isSelected = (matchId: string, outcome: Outcome) =>
  //   selections.some((s) => s.matchId === matchId && s.outcome === outcome);

  // // One pick per match: clicking the same price removes it, a different price replaces it
  // const toggleSelection = (match: Match, outcome: Outcome) => {
  //   setSelections((prev) => {
  //     if (prev.some((s) => s.matchId === match.id && s.outcome === outcome)) {
  //       return prev.filter((s) => s.matchId !== match.id);
  //     }
  //     const pick =
  //       outcome === "home"
  //         ? match.home
  //         : outcome === "away"
  //           ? match.away
  //           : "Draw";
  //     const next: Selection = {
  //       matchId: match.id,
  //       outcome,
  //       pick,
  //       matchName: `${match.home} v ${match.away}`,
  //       price: match.odds[outcome],
  //     };
  //     return [...prev.filter((s) => s.matchId !== match.id), next];
  //   });
  // };

  return (
    <>
      <NavBar active={page} onNavigate={setPage} />
      
      {/* <div className="layout">
        <SportsNav
          sports={sports}
          activeSport={activeSport}
          onSelect={setActiveSport}
        />
        <main className="content">
          {featured && (
            <FeaturedMatch
              match={featured}
              isSelected={isSelected}
              onToggle={toggleSelection}
            />
          )}
          <h2 className="section-title">Upcoming</h2>
          <MatchList
            matches={upcoming}
            isSelected={isSelected}
            onToggle={toggleSelection}
          />
        </main>
        <BetSlip
          selections={selections}
          onRemove={(id) =>
            setSelections((prev) => prev.filter((s) => s.matchId !== id))
          }
          onClear={() => setSelections([])}
        />
      </div> */}
    </>
  );
}
