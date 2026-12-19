import { createServerFn } from "@tanstack/react-start";

import { fetchSiteContent } from "./content.server";

export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => fetchSiteContent());
