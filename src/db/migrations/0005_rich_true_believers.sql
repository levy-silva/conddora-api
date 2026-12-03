ALTER TABLE "employees" DROP CONSTRAINT "employees_condominium_user_unique";--> statement-breakpoint
ALTER TABLE "employees" DROP CONSTRAINT "employees_user_id_users_id_fk";
--> statement-breakpoint
ALTER TABLE "employees" DROP COLUMN "user_id";