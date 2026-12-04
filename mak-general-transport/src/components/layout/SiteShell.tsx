import type { ReactNode } from "react";
import { SkipLink } from "./SkipLink";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SmoothScroll } from "./SmoothScroll";
import { FloatingContactBar } from "./FloatingContactBar";
import { SideContact } from "./SideContact";

/**
 * Site chrome. Pages render inside <main id="main">. For a dark hero (transparent navbar with white links)
 * add `data-hero="dark"` to the hero section. Other pages get the light glass navbar and should add top padding (pt-24).
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1} className="min-h-dvh outline-none">{children}</main>
      <Footer />
      <FloatingContactBar />
      <SideContact />
    </SmoothScroll>
  );
}
