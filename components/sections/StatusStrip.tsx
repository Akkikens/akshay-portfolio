import { status } from "@/lib/content";

/**
 * The bill's small print: current status as ruled key/value cells directly
 * under the running order. Every cell is visible at every width.
 */
export default function StatusStrip() {
  return (
    <div className="border-b border-line-bright bg-raised">
      <dl
        aria-label="Current status"
        className="mx-auto grid max-w-[88rem] grid-cols-2 px-5 md:grid-cols-3 md:px-11 xl:grid-cols-6"
      >
        {status.map((item) => (
          <div key={item.key} className="flex flex-col gap-1 py-4 pr-5">
            <dt className="text-[0.8125rem] font-bold tracking-[0.04em] text-ink-faint">{item.key}</dt>
            <dd className="m-0 text-[0.9375rem] font-semibold leading-snug text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
