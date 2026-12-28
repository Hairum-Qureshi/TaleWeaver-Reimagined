ALTER TABLE "characters" ALTER COLUMN "gender" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "starters" ADD COLUMN "num_likes" integer DEFAULT 0 NOT NULL;