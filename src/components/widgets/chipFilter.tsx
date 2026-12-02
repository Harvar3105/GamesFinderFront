"use client";

import { useId } from "react";
import { ChipToggle } from "@/components/ui";

interface ChipFilterProps<T extends string> {
  label: string;
  options: readonly T[];
  optionLabel: (option: T) => string;
  selected: T[];
  onChange: (selected: T[]) => void;
  /** A note under the chips. */
  hint?: string;
}

/** A row of toggle chips over a short fixed list; nothing selected means no filter. */
export default function ChipFilter<T extends string>({
  label,
  options,
  optionLabel,
  selected,
  onChange,
  hint,
}: ChipFilterProps<T>) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;

  const toggle = (option: T) =>
    onChange(
      selected.includes(option)
        ? selected.filter((value) => value !== option)
        : [...selected, option],
    );

  return (
    <div className="flex flex-wrap items-start gap-related-sm">
      <span id={labelId} className="flex min-h-9 shrink-0 basis-16 items-center typo-label">
        {label}
      </span>
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-related-xs">
        <div
          role="group"
          aria-labelledby={labelId}
          aria-describedby={hint ? hintId : undefined}
          className="flex flex-wrap gap-related-xs p-0.5"
        >
          {options.map((option) => (
            <ChipToggle
              key={option}
              selected={selected.includes(option)}
              onClick={() => toggle(option)}
            >
              {optionLabel(option)}
            </ChipToggle>
          ))}
        </div>
        {hint && (
          <p id={hintId} className="typo-small">
            {hint}
          </p>
        )}
      </div>
    </div>
  );
}
