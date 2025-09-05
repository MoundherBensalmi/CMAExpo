import {index, integer, sqliteTable, text} from "drizzle-orm/sqlite-core";
import {sql} from "drizzle-orm";

export const containers = sqliteTable(
    "containers",
    {
        id: integer("id").primaryKey(),
        containerNumber: text("container_number").notNull(),
        priority: integer("priority").notNull().default(0),
        fromDate: text("from_date"),
        toDate: text("to_date"),
        arrived: integer("arrived").notNull().default(0),
        jsonData: text("json_data"),
        rawData: text("raw_data"),
        createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`),
        deletedAt: text("deleted_at"),
        lastFetchAt: text("last_fetch_at"),
    },
    (table) => [
        index("idx_from_to_date").on(table.fromDate, table.toDate),
        index("idx_arrived").on(table.arrived),
        index("idx_last_fetch_at").on(table.lastFetchAt),
        index("idx_deleted_at").on(table.deletedAt),
    ]
);