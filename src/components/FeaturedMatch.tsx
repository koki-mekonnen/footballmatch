import type {Match,Outcome} from "../types";
import OddsButton from "./OddsButton";

interface Props{
    match: Match;
    isSelected: (matchId: string, outcome:Outcome) => boolean;
    onToggle: (match: Match, outcome: Outcome) =>void;
}

export default function FeaturedMatch({match,isSelected,onToggle}: Props){
    const [homeGoals,awayGoals]=match.score ?? [0,0];
    return (
      <section className="featured" area-label="Featured match">
        <p className="featured__meta">
          <span className="live-dot" aria-hidden="true" />
          Live, {match.minute}' in the {match.league}
        </p>
        <div className="scoreboard">
          <span className="scoreboard__team">{match.home}</span>
          <span className="scoreboard__score">
            {homeGoals}–{awayGoals}
          </span>
          <span className="scoreboard__team scoreboard__team--away">
            {match.away}
          </span>
        </div>
        <div className="featured__odds">
          <OddsButton
            label={match.home}
            price={match.odds.home}
            selected={isSelected(match.id, "home")}
            onToggle={() => onToggle(match, "home")}
          />
          <OddsButton
            label="Draw"
            price={match.odds.draw}
            selected={isSelected(match.id, "draw")}
            onToggle={() => onToggle(match, "draw")}
          />
          <OddsButton
            label={match.away}
            price={match.odds.away}
            selected={isSelected(match.id, "away")}
            onToggle={() => onToggle(match, "away")}
          />
        </div>
      </section>
    );
}