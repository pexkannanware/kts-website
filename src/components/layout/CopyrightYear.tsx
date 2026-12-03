"use cache";

import { cacheLife } from "next/cache";

/** Cached so the static shell can include the year without a dynamic hole. */
export default async function CopyrightYear() {
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
