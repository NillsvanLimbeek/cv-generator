ALTER TABLE `companies` RENAME COLUMN "company_name" TO "name";--> statement-breakpoint
DROP INDEX `companies_company_name_unique`;--> statement-breakpoint
CREATE UNIQUE INDEX `companies_name_unique` ON `companies` (`name`);