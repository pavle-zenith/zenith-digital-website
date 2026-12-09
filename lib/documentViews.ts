import { getSupabase } from "@/lib/supabase";
import type { ViewRow } from "@/lib/proposalViews";

/**
 * Stores one proposal or audit view in public.document_views, for RAVEN.
 * Server only: it uses the service-role client, which may insert into that
 * table and do nothing else with it.
 *
 * Returns false rather than throwing. getSupabase() already turns a client
 * it can't create into null (lib/supabase.ts), and a refused insert comes
 * back as an error; anything else unexpected is caught here too. A view that
 * can't be stored still gets its email, and the visitor's page never notices
 * either way. The log line carries Supabase's error code, never the row.
 */
export async function storeView(row: ViewRow): Promise<boolean> {
  try {
    const supabase = getSupabase();
    if (!supabase) return false;
    const { error } = await supabase.from("document_views").insert(row);
    if (error) {
      console.error(`document-view: insert failed (${error.code ?? "no code"}): ${error.message}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error("document-view: insert failed:", error instanceof Error ? error.message : String(error));
    return false;
  }
}
