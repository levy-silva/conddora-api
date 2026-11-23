ALTER TABLE "classes" ALTER COLUMN "name" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "classes" ADD CONSTRAINT "classes_name_unique" UNIQUE("name");