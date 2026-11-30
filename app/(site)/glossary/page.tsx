import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/JsonLd";
import { GlossaryHub } from "@/components/sections/glossary/GlossaryHub";
import { glossaryHubGraph, glossaryHubMetadata, glossaryRoutable, routableTerms } from "@/lib/glossary-index";

/**
 * /glossary, all terms. Off until the owner signs off (content/glossary
 * `glossaryLive`): routed only in a preview build, and noindexed there. A
 * category view (?category=wix) is rewritten to ./category/[category] by
 * next.config.ts, so it's a static page too.
 */
export const metadata: Metadata = glossaryHubMetadata;

export default function GlossaryPage() {
  if (!glossaryRoutable) notFound();
  return (
    <>
      <JsonLd data={glossaryHubGraph()} />
      <GlossaryHub terms={routableTerms} category={null} />
    </>
  );
}
