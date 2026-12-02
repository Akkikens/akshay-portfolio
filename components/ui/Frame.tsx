/** `1` reads "01": frame numbers on a proof sheet. */
export const frameNumber = (n: number) => String(n).padStart(2, "0");

/** The caption row under a frame: its number on the left, a label on the right. */
export function FrameCaption({
  n,
  label,
  className = "",
}: {
  n: number;
  label?: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`t-note flex items-baseline justify-between gap-4 text-ink-faint ${className}`}>
      <span className="tabular-nums">{frameNumber(n)}</span>
      {label ? <span className="min-w-0 text-right">{label}</span> : null}
    </span>
  );
}

type FrameProps = {
  /** Position in page order, shown as 01, 02 … Leave out for marks only. */
  n?: number;
  /** The caption's right-hand label. */
  label?: React.ReactNode;
  /** Skip the scroll unveil (the hero, which settles in on load). */
  still?: boolean;
  className?: string;
  children: React.ReactNode;
};

/**
 * A frame on the sheet: four L-shaped crop marks just outside the picture's
 * corners and, when numbered, a caption row beneath. The picture box (not
 * the frame) carries the scroll unveil, so the marks are never clipped.
 */
export default function Frame({ n, label, still = false, className = "", children }: FrameProps) {
  return (
    <figure className={`m-0 ${className}`}>
      <div className="relative">
        <div className={still ? undefined : "frame-pic"}>{children}</div>
        <span aria-hidden className="crop-mark crop-mark--tl" />
        <span aria-hidden className="crop-mark crop-mark--tr" />
        <span aria-hidden className="crop-mark crop-mark--bl" />
        <span aria-hidden className="crop-mark crop-mark--br" />
      </div>
      {n !== undefined ? (
        <figcaption className="mt-3">
          <FrameCaption n={n} label={label} />
        </figcaption>
      ) : null}
    </figure>
  );
}
