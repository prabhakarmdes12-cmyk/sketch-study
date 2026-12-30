import type { ReactNode } from "react";
import type { Store } from "@/lib/store";

/**
 * What a page is built from: the last path part of its address, when there is one, the query, and
 * whether this visitor hides AI pictures.
 */
export type ViewInput = { slug?: string; query: Record<string, string | string[] | undefined>; noAi?: boolean; lang?: "en" | "hi" };

/** Builds a page from a store. Null means there is nothing at this address. */
export type View = (store: Store, input: ViewInput) => Promise<ReactNode | null>;
