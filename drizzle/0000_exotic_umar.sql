CREATE TYPE "public"."u_article_status" AS ENUM('pending', 'done', 'failed');--> statement-breakpoint
CREATE TABLE "u_articles" (
	"u_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"u_user_id" text NOT NULL,
	"u_created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"u_url" text NOT NULL,
	"u_original_title" text NOT NULL,
	"u_excerpt" text DEFAULT '' NOT NULL,
	"u_korean_title" text,
	"u_summary" text,
	"u_source" text NOT NULL,
	"u_published_at" timestamp with time zone,
	"u_category_id" uuid NOT NULL,
	"u_status" "u_article_status" DEFAULT 'pending' NOT NULL,
	CONSTRAINT "u_articles_user_url_unique" UNIQUE("u_user_id","u_url"),
	CONSTRAINT "u_articles_id_user_unique" UNIQUE("u_id","u_user_id")
);
--> statement-breakpoint
CREATE TABLE "u_categories" (
	"u_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"u_user_id" text NOT NULL,
	"u_created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"u_name" text NOT NULL,
	"u_description" text NOT NULL,
	"u_deletable" boolean DEFAULT true NOT NULL,
	CONSTRAINT "u_categories_user_name_unique" UNIQUE("u_user_id","u_name"),
	CONSTRAINT "u_categories_id_user_unique" UNIQUE("u_id","u_user_id")
);
--> statement-breakpoint
CREATE TABLE "u_notion_connections" (
	"u_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"u_user_id" text NOT NULL,
	"u_created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"u_encrypted_token" text NOT NULL,
	"u_database_id" text NOT NULL,
	CONSTRAINT "u_notion_connections_user_unique" UNIQUE("u_user_id")
);
--> statement-breakpoint
CREATE TABLE "u_notion_saves" (
	"u_id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"u_user_id" text NOT NULL,
	"u_created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"u_article_id" uuid NOT NULL,
	"u_page_url" text NOT NULL,
	CONSTRAINT "u_notion_saves_article_unique" UNIQUE("u_article_id")
);
--> statement-breakpoint
ALTER TABLE "u_articles" ADD CONSTRAINT "u_articles_category_fk" FOREIGN KEY ("u_category_id","u_user_id") REFERENCES "public"."u_categories"("u_id","u_user_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "u_notion_saves" ADD CONSTRAINT "u_notion_saves_article_fk" FOREIGN KEY ("u_article_id","u_user_id") REFERENCES "public"."u_articles"("u_id","u_user_id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "u_articles_user_published_index" ON "u_articles" USING btree ("u_user_id","u_published_at");--> statement-breakpoint
CREATE INDEX "u_articles_category_index" ON "u_articles" USING btree ("u_category_id","u_user_id");