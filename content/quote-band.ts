import { quoteOf } from "./testimonials-data";

/** Default content of the QuoteBand component: three clients on a dark band. */
export const quoteBand = {
  heading: "What clients said after we launched their website",
  items: [
    {
      ...quoteOf("gemma-sole"),
      logo: "/logos-white/knode.png",
      logoAlt: "Knode AI",
      logoClass: "h-6",
    },
    {
      ...quoteOf("ivan-belobrajdic"),
      logo: "/logos-white/belistria.png",
      logoAlt: "Bel'Istria",
    },
    {
      ...quoteOf("uros-stanimirovic"),
      logo: "/logos-white/genroks.png",
      logoAlt: "Genroks AI",
    },
  ],
};
