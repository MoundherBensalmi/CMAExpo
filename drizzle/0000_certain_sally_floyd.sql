CREATE TABLE `containers` (
	`id` integer PRIMARY KEY NOT NULL,
	`container_number` text NOT NULL,
	`priority` integer DEFAULT 0 NOT NULL,
	`from_date` text,
	`to_date` text,
	`arrived` integer DEFAULT 0 NOT NULL,
	`json_data` text,
	`raw_data` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP,
	`deleted_at` text,
	`last_fetch_at` text
);
--> statement-breakpoint
CREATE INDEX `idx_from_to_date` ON `containers` (`from_date`,`to_date`);--> statement-breakpoint
CREATE INDEX `idx_arrived` ON `containers` (`arrived`);--> statement-breakpoint
CREATE INDEX `idx_last_fetch_at` ON `containers` (`last_fetch_at`);--> statement-breakpoint
CREATE INDEX `idx_deleted_at` ON `containers` (`deleted_at`);