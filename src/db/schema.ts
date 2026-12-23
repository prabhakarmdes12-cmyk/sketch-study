import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

export type StudyNotes = {
  focus: string;
  landmarks: string[];
  pencil: string[];
  watercolor: string[];
};

/** Binary image storage (user uploads + study photos), base64 encoded. */
export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  mime: text("mime").notNull(),
  data: text("data").notNull(),
  width: integer("width").notNull().default(0),
  height: integer("height").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Portrait / figure reference images with study metadata. */
export const refs = pgTable(
  "refs",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    description: text("description").notNull().default(""),
    src: text("src").notNull(),
    imageId: integer("image_id").references(() => images.id, { onDelete: "set null" }),
    width: integer("width").notNull(),
    height: integer("height").notNull(),
    category: text("category").notNull(),
    shot: text("shot").notNull(),
    angle: text("angle").notNull(),
    lighting: text("lighting").notNull(),
    gender: text("gender").notNull().default("woman"),
    ageGroup: text("age_group").notNull().default("adult"),
    difficulty: text("difficulty").notNull().default("intermediate"),
    mediums: text("mediums").array().notNull().default(sql`'{}'::text[]`),
    tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
    palette: text("palette").array().notNull().default(sql`'{}'::text[]`),
    notes: jsonb("notes").$type<StudyNotes>(),
    credit: text("credit").notNull().default(""),
    creditUrl: text("credit_url"),
    featured: boolean("featured").notNull().default(false),
    source: text("source").notNull().default("seed"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("refs_category_idx").on(t.category)],
);

/** Journal entries: one logged drawing / painting study. */
export const studies = pgTable(
  "studies",
  {
    id: serial("id").primaryKey(),
    refId: integer("ref_id").references(() => refs.id, { onDelete: "set null" }),
    medium: text("medium").notNull(),
    studyType: text("study_type").notNull(),
    durationSec: integer("duration_sec").notNull().default(0),
    rating: integer("rating").notNull().default(3),
    notes: text("notes").notNull().default(""),
    imageId: integer("image_id").references(() => images.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("studies_created_idx").on(t.createdAt)],
);

export const favorites = pgTable("favorites", {
  refId: integer("ref_id")
    .primaryKey()
    .references(() => refs.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Timed practice sessions (gesture / class mode). */
export const practiceSessions = pgTable("practice_sessions", {
  id: serial("id").primaryKey(),
  mode: text("mode").notNull(),
  label: text("label").notNull(),
  poses: integer("poses").notNull().default(0),
  totalSec: integer("total_sec").notNull().default(0),
  refIds: integer("ref_ids").array().notNull().default(sql`'{}'::integer[]`),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type RefRow = typeof refs.$inferSelect;
export type StudyRow = typeof studies.$inferSelect;
export type SessionRow = typeof practiceSessions.$inferSelect;
