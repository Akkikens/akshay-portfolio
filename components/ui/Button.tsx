type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  size?: "default" | "small";
  download?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/**
 * The page's action: an 8px-cornered block. `solid` is the accent primary,
 * `outline` the ruled secondary. Colours adapt to the band in CSS (`.on-band`).
 */
export default function Button({
  href,
  children,
  variant = "solid",
  size = "default",
  download,
  external,
  className = "",
  ariaLabel,
}: ButtonProps) {
  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      className={`btn ${variant === "solid" ? "btn--solid" : ""} ${size === "small" ? "btn--small" : ""} ${className}`}
    >
      {children}
    </a>
  );
}
