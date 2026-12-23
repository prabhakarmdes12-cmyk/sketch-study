import type { ReactNode } from "react";
import type { Store } from "@/lib/store";

/** What a page address says: the last path part, when there is one, and the query. */
export type ViewInput = { slug?: string; query: Record<string, string | string[] | undefined> };

/** Builds a page from a store. Null means there is nothing at this address. */
export type View = (store: Store, input: ViewInput) => Promise<ReactNode | null>;
