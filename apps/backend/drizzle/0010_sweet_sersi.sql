CREATE TYPE "public"."original_or_canon" AS ENUM('original', 'canon');--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "picture" text NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "show_on_profile" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "about_me" text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "original_or_canon" "original_or_canon" NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "fandom" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "creator_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "gender" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "personality" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "traits" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "likes" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "dislikes" text;--> statement-breakpoint
ALTER TABLE "characters" ADD COLUMN "hobbies" text;--> statement-breakpoint
ALTER TABLE "characters" ADD CONSTRAINT "characters_creator_id_users_id_fk" FOREIGN KEY ("creator_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;