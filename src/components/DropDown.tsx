import { useState } from "react";

interface DropDownProps{
    label: string;
    options?: string[];
    onSelect?: (option: string) => void;
}

export default function DropDown({label,options=[],onSelect}: DropDownProps){

    const [open, setOpen]=useState(false);
    return (
      <div className="relative flex w-[220px] min-w-0 shrink flex-col gap-1 text-white">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-[37px] w-full cursor-pointer items-center justify-between rounded-[8px] border border-[#7272A4] bg-[#1E1E3F] px-4 text-[18px] font-raleway font-semibold leading-none uppercase transition-colors hover:bg-[#26264F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>{label}</span>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`transition-transform ${open ? "rotate-180" : ""}`}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {open && (
          <ul
            role="listbox"
            className="absolute top-full z-10 mt-1 w-full overflow-hidden rounded-[8px] border border-[#7272A4] bg-[#1E1E3F]"
          >
            {options.map((option) => (
              <li key={option} role="option">
                <button
                  type="button"
                  onClick={() => {
                    onSelect?.(option);
                    setOpen(false);
                  }}
                  className="w-full cursor-pointer px-4 py-2 text-left text-button uppercase hover:bg-white/10"
                >
                    {option}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
}