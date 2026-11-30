/**
 * /project-request sits outside the (site) group, like /partner-showcase, so
 * the site Nav and Footer never render here: the page is a link Pavle sends to
 * one person, and the nav's pricing and booking routes would only pull them
 * out of the form. Since 27 Nov 2026 the form is a full-screen flow, one
 * question a screen, and draws its own header (the wordmark and the count)
 * and <main>; see components/forms/ProjectRequestForm.tsx. The cookie banner
 * and analytics come from the root layout as on every route.
 */
export default function ProjectRequestLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
