ALTER TABLE "chats" ADD COLUMN "initiator_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "chats" ADD CONSTRAINT "chats_initiator_id_users_id_fk" FOREIGN KEY ("initiator_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "chats" ADD CONSTRAINT "unique_starter_response" UNIQUE("starter_id","initiator_id");--> statement-breakpoint
ALTER TABLE "participants" ADD CONSTRAINT "unique_chat_participant" UNIQUE("chat_id","user_id");