import type { Metadata } from "next";

import Button from "@/components/ui/Button";

/**
 * Without this export the 404 inherits the root layout's metadata wholesale —
 * homepage canonical, `index, follow` robots (contradicting the `noindex`
 * Next injects on 404s), and the homepage OG/twitter card: the textbook
 * soft-404 signature. Every key here exists to override that inheritance.
 */
export const metadata: Metadata = {
  title: { absolute: "404 · Akshay Kalapgar" },
  description: "This page does not exist.",
  robots: { index: false, follow: false },
  alternates: {},
  openGraph: {
    title: "404 · Akshay Kalapgar",
    description: "This page does not exist.",
  },
  twitter: {
    card: "summary",
    title: "404 · Akshay Kalapgar",
    description: "This page does not exist.",
  },
};

export default function NotFound() {
  return (
    <main className="on-coral flex min-h-[100dvh] w-full flex-col justify-between bg-coral px-5 py-8 text-on-coral md:px-11">
      <p className="text-[0.9375rem] font-semibold">Page not found</p>

      <div>
        <h1 className="display text-[min(46vw,60svh)]">404</h1>

        <p className="mt-6 max-w-[44ch] text-[1.25rem] font-medium leading-[1.4]">
          Nothing lives at this address. The rest of the site is one tap away.
        </p>

        <Button href="/" variant="solid" className="mt-8">
          Back to the homepage
        </Button>
      </div>
    </main>
  );
}
