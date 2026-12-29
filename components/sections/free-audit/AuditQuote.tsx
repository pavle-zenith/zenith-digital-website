import { ClientQuote } from "@/components/sections/ClientQuote";
import { auditQuote } from "@/content/free-website-audit";

/**
 * One client in one row, closing the before/after band above it. The label
 * says what they hired us for: a website, not an audit.
 */
export function AuditQuote() {
  return <ClientQuote id={auditQuote.id} label={auditQuote.label} />;
}
