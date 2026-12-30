CREATE TYPE "public"."message_form" AS ENUM('OOC', 'IC');--> statement-breakpoint
ALTER TABLE "messages" ADD COLUMN "form" "message_form" DEFAULT 'OOC' NOT NULL;