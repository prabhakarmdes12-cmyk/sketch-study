CREATE TABLE "foundation_progress" (
	"owner" text PRIMARY KEY NOT NULL,
	"done" integer[] DEFAULT '{}'::integer[] NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
