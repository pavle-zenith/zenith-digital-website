import { ProjectCard } from "@/components/ui/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { afterBooking as c } from "@/content/book-a-call";
import { caseStudyCards } from "@/content/case-studies";

/** Two case studies, in place of the rest of the page once a call is booked. */
export function WhileYouWait() {
  const cards = c.slugs.flatMap((slug) => caseStudyCards.find((card) => card.slug === slug) ?? []);

  return (
    <Section tone="light" frameClassName="!py-16 md:!py-20">
      <h2 className="font-display text-h2 font-medium leading-tight tracking-tight text-balance">{c.heading}</h2>
      <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-6">
        {cards.map((card) => (
          <ProjectCard key={card.slug} card={card} detail />
        ))}
      </div>
      <Button cta={{ ...c.link, variant: "secondary" }} tone="light" className="mt-6 md:mt-8" />
    </Section>
  );
}
