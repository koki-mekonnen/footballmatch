import type {Sport} from "../types";

interface Props{
    sports: Sport[];
    activeSport: string;
    onSelect: (id: string) => void;
}


export default function SportsNav({sports, activeSport, onSelect}: Props){
    return (
      <aside className="sports-nav" aria-label="Sports">
        <h2 className="panel-title">Sports</h2>
        <ul>
          {sports.map((s) => (
            <li key={s.id}>
              <button
                className={
                  s.id === activeSport ? "sport-link is-active" : "sport-link"
                }
                onClick={() => onSelect(s.id)}
              >
                <span aria-hidden="true">{s.icon}</span>
                <span className="sport-link__name">{s.name}</span>
                <span className="sport-link__count">{s.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    );
}