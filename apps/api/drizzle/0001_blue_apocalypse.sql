CREATE TABLE "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"provider_id" integer NOT NULL,
	"title" varchar(255) NOT NULL,
	"description" text NOT NULL,
	"cost" double precision NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "posts" ADD CONSTRAINT "posts_provider_id_providers_id_fk" FOREIGN KEY ("provider_id") REFERENCES "public"."providers"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clients" DROP COLUMN "budget";--> statement-breakpoint
ALTER TABLE "providers" DROP COLUMN "expertise";--> statement-breakpoint
ALTER TABLE "providers" DROP COLUMN "hourly_rate";--> statement-breakpoint
ALTER TABLE "providers" DROP COLUMN "available_from";--> statement-breakpoint
ALTER TABLE "providers" DROP COLUMN "available_to";