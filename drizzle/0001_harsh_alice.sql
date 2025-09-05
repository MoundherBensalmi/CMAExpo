ALTER TABLE `containers` ADD `last_sync_at` text;--> statement-breakpoint
ALTER TABLE `containers` DROP COLUMN `priority`;--> statement-breakpoint
ALTER TABLE `containers` DROP COLUMN `raw_data`;