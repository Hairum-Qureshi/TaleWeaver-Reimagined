CREATE TABLE "starters" (
	"id" text PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"hash_tags" text[],
	"owner_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
DROP TABLE "starter" CASCADE;--> statement-breakpoint
ALTER TABLE "starters" ADD CONSTRAINT "starters_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;