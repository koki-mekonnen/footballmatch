// Step 9: Bet slip with a stake per selection and calculated returns
import { useState } from "react";
import type { Selection } from "../types";

interface Props {
  selections: Selection[];
  onRemove: (matchId: string) => void;
  onClear: () => void;
}

export default function BetSlip({ selections, onRemove, onClear }: Props) {
  const [stakes, setStakes] = useState<Record<string, string>>({});
  const [placed, setPlaced] = useState(false);

  const stakeFor = (id: string) => parseFloat(stakes[id] ?? "") || 0;
  const totalStake = selections.reduce(
    (sum, s) => sum + stakeFor(s.matchId),
    0,
  );
  const totalReturn = selections.reduce(
    (sum, s) => sum + stakeFor(s.matchId) * s.price,
    0,
  );

  const placeBets = () => {
    setPlaced(true);
    setStakes({});
    onClear();
  };

  return (
    <aside className="slip" aria-label="Bet slip">
      <h2 className="panel-title">
        Bet slip <span className="slip__count">{selections.length}</span>
      </h2>

      {selections.length === 0 ? (
        <p className="empty">
          {placed ? "Bets placed (demo only). " : ""}Tap a price to add it here.
        </p>
      ) : (
        <>
          <ul className="slip__list">
            {selections.map((s) => (
              <li key={s.matchId} className="slip__item">
                <div className="slip__top">
                  <strong>{s.pick}</strong>
                  <span className="slip__price">{s.price.toFixed(2)}</span>
                </div>
                <p className="slip__match">{s.matchName}</p>
                <div className="slip__bottom">
                  <label>
                    Stake
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      inputMode="decimal"
                      value={stakes[s.matchId] ?? ""}
                      onChange={(e) =>
                        setStakes({ ...stakes, [s.matchId]: e.target.value })
                      }
                    />
                  </label>
                  <button
                    className="link-btn"
                    onClick={() => onRemove(s.matchId)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <dl className="slip__totals">
            <div>
              <dt>Total stake</dt>
              <dd>{totalStake.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Potential return</dt>
              <dd>{totalReturn.toFixed(2)}</dd>
            </div>
          </dl>
          <button
            className="btn btn--primary btn--block"
            disabled={totalStake === 0}
            onClick={placeBets}
          >
            Place bets
          </button>
        </>
      )}
    </aside>
  );
}
