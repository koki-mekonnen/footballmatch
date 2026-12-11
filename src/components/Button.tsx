import type { ComponentProps } from "react";

type Color = "primary" | "secondary";
type Size = "small" | "medium" | "large" | "mobileLarge";
type LabelVariant = "filled" | "outlined" | "text";
type IconVariant = "iconFilled" | "iconOutlined";
type Variant = LabelVariant | IconVariant;

// Props every button shares. "color" is removed from the HTML props first,
// because <button> already has a color attribute of type string.
type BaseProps = Omit<ComponentProps<"button">, "color"> & {
  color?: Color;
  size?: Size;
};

// Filled / Outlined / Text: must have a label, icon is optional
type LabelButtonProps = BaseProps & {
  variant?: LabelVariant;
  label: string;
  icon?: string;
};

// Icon filled / Icon Outlined: must have an icon and an aria-label, no label allowed
type IconButtonProps = BaseProps & {
  variant: IconVariant;
  icon: string;
  "aria-label": string;
  label?: never;
};

type Props = LabelButtonProps | IconButtonProps;

const base =
  "inline-flex items-center justify-center text-button uppercase " +
  "transition cursor-pointer " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary " +
  "disabled:cursor-not-allowed disabled:opacity-40";

// Color × Type (the Figma grid). Outlines use inset rings so they
// don't add to the size, matching Figma's inside borders.
const colorStyles: Record<Color, Record<Variant, string>> = {
  primary: {
    filled: "bg-primary text-white hover:shadow-lg hover:shadow-primary/40",
    outlined: "ring-1 ring-inset ring-primary text-primary hover:bg-primary/10",
    text: "text-primary hover:bg-primary/10",
    iconFilled: "bg-primary hover:shadow-lg hover:shadow-primary/40",
    iconOutlined: "ring-1 ring-inset ring-[#8B5CF6] hover:bg-[#8B5CF6]/10",
  },
  secondary: {
    filled: "bg-secondary text-white hover:bg-secondary-hover",
    outlined:
      "ring-1 ring-inset ring-secondary text-secondary hover:bg-secondary-hover hover:text-white",
    text: "text-secondary hover:bg-secondary-hover hover:text-white",
    iconFilled: "bg-secondary hover:bg-secondary-hover",
    iconOutlined: "ring-1 ring-inset ring-[#8B5CF6] hover:bg-[#8B5CF6]/10",
  },
};

// Padding per size (shared by labelled and icon-only buttons)
const sizeStyles: Record<Size, string> = {
  small: "gap-2.5 px-2 py-1", // confirmed: padding 4 / 8
  medium: "gap-2.5 px-4 py-2", // confirmed: padding 8 / 16
  large: "gap-2.5 px-6 py-3", // check: should total 54px tall
  mobileLarge: "w-full gap-2.5 px-6 py-3", // check
};

// Icon size inside the button
const iconOnlySize = "size-[30px]"; // confirmed from the 62×46 icon button
const iconWithLabelSize = "size-4"; // check: click the "+" in a labelled button

export default function Button(props: Props) {
  const {
    color = "primary",
    variant = "filled",
    size = "medium",
    icon,
    label,
    className = "",
    ...rest
  } = props;

  const iconOnly = variant === "iconFilled" || variant === "iconOutlined";
  // Default radius, unless the caller passes their own rounded-* class
  const radius = /(^|\s)rounded/.test(className) ? "" : "rounded-lg";

  return (
    <button
      className={`${base} ${radius} ${colorStyles[color][variant]} ${sizeStyles[size]} ${className}`}
      {...rest}
    >
      {icon && (
        <img
          src={icon}
          alt=""
          className={iconOnly ? iconOnlySize : iconWithLabelSize}
        />
      )}
      {!iconOnly && label && <span>{label}</span>}
    </button>
  );
}
