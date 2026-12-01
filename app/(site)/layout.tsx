import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Nav } from "@/components/layout/Nav";
import { industryMenu } from "@/content/industries";
import { getResourcesMenu } from "@/lib/resources-menu";
import { Footer } from "@/components/layout/Footer";
import { PageTransitions } from "@/components/layout/PageTransitions";

/**
 * Site chrome for every public route. A route group, so the URLs are
 * untouched: app/(site)/about is still /about. It exists so that one route,
 * /partner-showcase, can sit outside it with its own header and footer
 * (see that route's layout).
 */
/**
 * Hourly: the announcement bar's month is worked out when a page renders
 * (this month before the 15th, next month from the 15th), so pages refresh
 * at least hourly to roll it over, and to start or end a scheduled message,
 * without a redeploy.
 */
export const revalidate = 3600;

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // The Resources menu's compare column and latest post (server-side, like
  // the Industries menu).
  const resources = await getResourcesMenu();
  return (
    <>
      <AnnouncementBar />
      <Nav industryMenu={industryMenu()} resources={resources} />
      <main id="main">{children}</main>
      <Footer />
      {/* After <main>, so its layout effect runs once Next has scrolled the new page. */}
      <PageTransitions />
    </>
  );
}
