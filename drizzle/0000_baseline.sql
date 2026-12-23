-- Baseline. Databases created before migrations existed already contain these tables,
-- so every statement is written to be a no-op when its object is present.
CREATE TABLE IF NOT EXISTS "favorites" (
	"ref_id" integer PRIMARY KEY NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "images" (
	"id" serial PRIMARY KEY NOT NULL,
	"mime" text NOT NULL,
	"data" text NOT NULL,
	"width" integer DEFAULT 0 NOT NULL,
	"height" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "practice_sessions" (
	"id" serial PRIMARY KEY NOT NULL,
	"mode" text NOT NULL,
	"label" text NOT NULL,
	"poses" integer DEFAULT 0 NOT NULL,
	"total_sec" integer DEFAULT 0 NOT NULL,
	"ref_ids" integer[] DEFAULT '{}'::integer[] NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "refs" (
	"id" serial PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"title" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"src" text NOT NULL,
	"image_id" integer,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"category" text NOT NULL,
	"shot" text NOT NULL,
	"angle" text NOT NULL,
	"lighting" text NOT NULL,
	"gender" text DEFAULT 'woman' NOT NULL,
	"age_group" text DEFAULT 'adult' NOT NULL,
	"difficulty" text DEFAULT 'intermediate' NOT NULL,
	"mediums" text[] DEFAULT '{}'::text[] NOT NULL,
	"tags" text[] DEFAULT '{}'::text[] NOT NULL,
	"palette" text[] DEFAULT '{}'::text[] NOT NULL,
	"notes" jsonb,
	"credit" text DEFAULT '' NOT NULL,
	"credit_url" text,
	"featured" boolean DEFAULT false NOT NULL,
	"source" text DEFAULT 'seed' NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "refs_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "studies" (
	"id" serial PRIMARY KEY NOT NULL,
	"ref_id" integer,
	"medium" text NOT NULL,
	"study_type" text NOT NULL,
	"duration_sec" integer DEFAULT 0 NOT NULL,
	"rating" integer DEFAULT 3 NOT NULL,
	"notes" text DEFAULT '' NOT NULL,
	"image_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DO $$ BEGIN
	IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'favorites_ref_id_refs_id_fk' AND conrelid = '"favorites"'::regclass) THEN
		ALTER TABLE "favorites" ADD CONSTRAINT "favorites_ref_id_refs_id_fk" FOREIGN KEY ("ref_id") REFERENCES "public"."refs"("id") ON DELETE cascade ON UPDATE no action;
	END IF;
END $$;--> statement-breakpoint
DO $$ BEGIN
	IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'refs_image_id_images_id_fk' AND conrelid = '"refs"'::regclass) THEN
		ALTER TABLE "refs" ADD CONSTRAINT "refs_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
	END IF;
END $$;--> statement-breakpoint
DO $$ BEGIN
	IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'studies_ref_id_refs_id_fk' AND conrelid = '"studies"'::regclass) THEN
		ALTER TABLE "studies" ADD CONSTRAINT "studies_ref_id_refs_id_fk" FOREIGN KEY ("ref_id") REFERENCES "public"."refs"("id") ON DELETE set null ON UPDATE no action;
	END IF;
END $$;--> statement-breakpoint
DO $$ BEGIN
	IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'studies_image_id_images_id_fk' AND conrelid = '"studies"'::regclass) THEN
		ALTER TABLE "studies" ADD CONSTRAINT "studies_image_id_images_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."images"("id") ON DELETE set null ON UPDATE no action;
	END IF;
END $$;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "refs_category_idx" ON "refs" USING btree ("category");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "studies_created_idx" ON "studies" USING btree ("created_at");
