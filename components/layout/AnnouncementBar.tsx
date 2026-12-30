import { AnnouncementMessage } from "@/components/layout/AnnouncementMessage";
import { announcement } from "@/content/home";
import { resolveAnnouncement } from "@/lib/announcement";

/**
 * The thin ink bar above the nav (owner, 20 Nov 2026): 36px, one line, white
 * on the near-black ink, sticky with the nav and not dismissible. The message
 * is resolved here, on the server, so the month and the count are in the
 * HTML; phone and desktop copy swap by CSS. Only the choice between the site's
 * message and a page's own runs in the browser too (AnnouncementMessage), and
 * the server has already made it, so nothing shifts or flickers on load.
 *
 * It pins at the top and the nav pins right under it through --announce-h
 * (globals.css), which every sticky offset and anchor margin on the site
 * adds, so nothing lands underneath the pair.
 *
 * The ticker: a white dot with a slow ping, the one bit of motion that says
 * "this is live". Still for prefers-reduced-motion.
 */
export function AnnouncementBar() {
  const message = resolveAnnouncement(announcement);
  if (!message) return null;

  return (
    <section
      id="announcement"
      aria-label={announcement.regionLabel}
      className="vt-announce tone-dark sticky top-0 z-50 bg-accent text-accent-ink"
    >
      <div className="flex h-9 items-center justify-center px-4">
        <AnnouncementMessage message={message} pages={announcement.pages} />
      </div>
    </section>
  );
}
