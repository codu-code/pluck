import { fromIntlLocale } from "@pluck/i18n";
import { getLocale } from "next-intl/server";
import { MCP_RESOURCE } from "./auth";
import { siteAlternates } from "./siteUrls";
import { ORIGIN } from "./origin";

// Where the marketing site sends people.
export const REPO_URL = "https://github.com/codu-code/pluck";
// The App Store listing. The site's own "iPhone" links go to /iphone, which has this, the set-up steps and a code to scan.
export const APP_STORE_URL = "https://apps.apple.com/app/id6826823049";
export const LICENCE = "Apache-2.0";
export const CONNECTOR_URL = MCP_RESOURCE;


// A site page's canonical and hreflang links, absolute (the root layout's metadataBase carries the language's prefix,
// for the preview card), for the language it's shown in.
export async function pageMeta(path: string) {
  return { alternates: siteAlternates(fromIntlLocale(await getLocale()), path, ORIGIN) };
}
