import football from "../assets/icons/football.svg"
import languageIcon from "../assets/icons/english.svg";
import Button from "./Button";
import DropDown from "./DropDown";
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

const filters = [
  { label: "Round", options: ["Round 1", "Round 2", "Round 3"] },
  { label: "All Team", options: ["Barcelona", "Real Madrid", "Valencia"] },
  { label: "Completions", options: ["Completed", "In progress", "Upcoming"] },
  { label: "Date Range", options: ["Last 7 days", "Last 30 days", "This season"] },
];

interface Props{
    active: Page;
    onNavigate: (page: Page) => void;
}
 const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";


  
export default function NavBar({ active, onNavigate }: Props) {
  return (
    <div className="w-full bg-[#1E1E3F]">
      <div className="h-[100px] w-full px-[120px] text-white">
          <div className="mx-auto flex h-full max-w-[1489px] items-center justify-between gap-6 min-[1728px]:justify-start min-[1728px]:gap-[216px]">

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
              className="rounded-md"
            />
            <Button
              variant="iconOutlined"
              icon={languageIcon}
              aria-label="Change language"
              className="rounded-md"
            />
          </div>
        </div>
      </div>
      <div className="border-t-[1px] border-[#7272A4]"></div>
      <div className="h-[100px] w-full px-[120px] text-white">
        <div className="mx-auto flex h-full max-w-[1489px] items-center justify-between gap-6 min-[1728px]:justify-start min-[1728px]:gap-[159px]">
          <div className="flex">
            <Button variant="outlined" label="All" />
            <Button variant="text" label="Results" />
            <Button variant="text" label="Fixtures" />
          </div>
          <div className="flex gap-4 min-[1728px]:gap-[65px]">
            {filters.map((f) => (
              <DropDown key={f.label} label={f.label} options={f.options} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
