ALTER TABLE "starter" RENAME COLUMN "hashTags" TO "hash_tags";--> statement-breakpoint
ALTER TABLE "starter" ADD COLUMN "owner_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "starter" ADD CONSTRAINT "starter_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;