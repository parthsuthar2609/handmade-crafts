import { cacheLife } from "next/cache";

/**
 * Current year for the footer. Cached and revalidated daily, so the prerendered
 * shell stays static while the year still rolls over on its own.
 */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
