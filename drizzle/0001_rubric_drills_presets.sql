-- Additive only: existing studies keep their rating; new columns start as NULL.
CREATE TABLE IF NOT EXISTS "class_presets" (
	"id" serial PRIMARY KEY NOT NULL,
	"label" text NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"segments" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "studies" ALTER COLUMN "rating" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "studies" ALTER COLUMN "rating" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "practice_sessions" ADD COLUMN IF NOT EXISTS "drill_id" text;--> statement-breakpoint
ALTER TABLE "practice_sessions" ADD COLUMN IF NOT EXISTS "rubric" jsonb;--> statement-breakpoint
ALTER TABLE "studies" ADD COLUMN IF NOT EXISTS "rubric" jsonb;--> statement-breakpoint
ALTER TABLE "studies" ADD COLUMN IF NOT EXISTS "drill_id" text;--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "studies_ref_idx" ON "studies" USING btree ("ref_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "studies_drill_idx" ON "studies" USING btree ("drill_id");
