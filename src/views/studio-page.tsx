import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import NotFound from "@/app/not-found";
import { BrowserPage } from "@/components/BrowserPage";
import { db } from "@/db";
import { BROWSER_SLUG, readSnapshot, type BrowserSnapshot } from "@/lib/browser-data";
import { openStore } from "@/lib/store";
import { NO_AI_COOKIE } from "@/lib/taxonomy";
import type { View, ViewInput } from "./types";

type Render = (input: ViewInput, snapshot: BrowserSnapshot) => Promise<ReactNode>;

/**
 * Renders a view from the database, or, without one, inside a wrapper that adds the work saved in
 * the visitor's browser. `render` is the page's own server action, which calls renderSaved().
 */
export async function studioPage(view: View, address: ViewInput, render: Render, waits = false) {
  const noAi = (await cookies()).get(NO_AI_COOKIE)?.value === "1";
  const input = { ...address, noAi };
  const page = await view(openStore(undefined, noAi), input);
  const onlyHere = !db && !page && Boolean(input.slug?.startsWith(BROWSER_SLUG));
  if (!page && !onlyHere) notFound();
  if (db) return page;
  return (
    <BrowserPage input={input} render={render} waits={waits || onlyHere} onlyHere={onlyHere}>
      {page ?? <NotFound />}
    </BrowserPage>
  );
}

/** Renders a view with data a browser sent. Nothing is kept, and a studio with a database ignores it. */
export async function renderSaved(view: View, input: ViewInput, snapshot: unknown): Promise<ReactNode> {
  const slug = typeof input?.slug === "string" ? input.slug : undefined;
  const query = input?.query && typeof input.query === "object" ? input.query : {};
  const noAi = input?.noAi === true;
  const lang = input?.lang === "hi" ? "hi" : "en";
  return (await view(openStore(readSnapshot(snapshot), noAi), { slug, query, noAi, lang })) ?? <NotFound />;
}
