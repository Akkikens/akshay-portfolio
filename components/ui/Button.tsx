type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  download?: boolean;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

/**
 * The bill's action: a square-cornered ink block. `solid` is the filled
 * primary, `outline` the ruled secondary. Hover inverts as a hard cut; the
 * colours adapt to the field it sits on (`.on-coral`, `.on-band`) in CSS.
 */
export default function Button({
  href,
  children,
  variant = "solid",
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
      className={`btn ${variant === "solid" ? "btn--solid" : ""} ${className}`}
    >
      {children}
    </a>
  );
}
