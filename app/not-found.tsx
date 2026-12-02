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
    <main className="flex min-h-[100dvh] w-full flex-col justify-center bg-void px-5 py-20 text-ink md:px-10">
      <div className="mx-auto w-full max-w-[76rem]">
        <h1 className="t-name">404</h1>

        <p className="t-lead mt-6 max-w-[44ch]">
          Nothing lives at this address. The rest of the site is one tap away.
        </p>

        <Button href="/" variant="solid" className="mt-8">
          Back to the homepage
        </Button>
      </div>
    </main>
  );
}
