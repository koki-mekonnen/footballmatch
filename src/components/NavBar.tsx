import football from "../assets/icons/football.svg"
import languageIcon from "../assets/icons/english.svg";
import Button from "./Button";
export type Page =
  | "matches"
  | "standings"
  | "teams"
  | "players"
  | "comparison"
  | "statistics"
  | "venues";

const links: { id: Page; label: string }[] = [
  { id: "matches", label: "Matches" },
  { id: "standings", label: "Standings" },
  { id: "teams", label: "Teams" },
  { id: "players", label: "Players" },
  { id: "comparison", label: "Comparison" },
  { id: "statistics", label: "Statistics" },
  { id: "venues", label: "Venues" },
];

interface Props{
    active: Page;
    onNavigate: (page: Page) => void;
}
 const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function NavBar({ active, onNavigate }: Props) {
  return (
    <div className="h-[100px] w-full bg-[#1E1E3F] px-[120px] text-white">
      <div className="mx-auto flex h-full max-w-[1488px] items-center justify-between">
        <h2 className="font-bold text-white text-h2">FOOTSTATS</h2>
        <ul className="flex items-center gap-2">
              {links.map((link) => {
                const isActive = link.id === active;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className={`block rounded-md px-3 py-2 text-xs font-semibold uppercase transition-colors ${focusRing} ${
                        isActive ? "bg-accent" : "hover:bg-white/10"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
        </ul>
        <div className="flex items-center gap-6">
          <Button
            variant="iconOutlined"
            icon={football}
            aria-label="Settings"
          />
          <Button
            variant="iconOutlined"
            icon={languageIcon}
            aria-label="Change language"
          />
        </div>
      </div>
    </div>
  );
}
