CREATE TABLE "slots" (
	"id" serial PRIMARY KEY NOT NULL,
	"post_id" integer NOT NULL,
	"start_time" timestamp NOT NULL,
	"end_time" timestamp NOT NULL,
	"is_booked" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
ALTER TABLE "posts" RENAME COLUMN "cost" TO "hourly_rate";--> statement-breakpoint
ALTER TABLE "posts" ALTER COLUMN "description" SET DATA TYPE varchar(500);--> statement-breakpoint
ALTER TABLE "slots" ADD CONSTRAINT "slots_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE no action ON UPDATE no action;