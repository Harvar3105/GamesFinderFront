import type { CSSProperties } from "react";
import { mergeClassNames } from "@/components/helpers/mergeClassNames";

// Single-color SVG files from `public/`. Add a new file there and its name (without `.svg`) here.
export const PUBLIC_ICON_NAMES = ["nintendo", "pc", "playstation", "steam", "xbox"] as const;

export type PublicIconName = (typeof PUBLIC_ICON_NAMES)[number];

interface PublicIconProps {
  name: PublicIconName;
  /** Size in px, a multiple of 4: 16–24 next to text, 40–48 standalone. */
  size?: number;
  /** Color is inherited (`currentColor`; the theme text color by default); override with a `text-*` class. */
  className?: string;
  label?: string;
}

/**
 * The SVG is used as a CSS mask over a `currentColor` fill, so the file's own colors are ignored
 * and the icon follows the theme: dark in the light theme, light in the dark theme.
 */
export default function PublicIcon({ name, size = 24, className, label }: PublicIconProps) {
  const iconUrl = `url(/${name}.svg)`;
  const style: CSSProperties = {
    width: size,
    height: size,
    maskImage: iconUrl,
    WebkitMaskImage: iconUrl,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
    maskSize: "contain",
    WebkitMaskSize: "contain",
  };

  return (
    <span
      className={mergeClassNames("inline-block shrink-0 bg-current", className)}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
