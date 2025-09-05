import {InferSelectModel} from "drizzle-orm";
import {containers} from "@/db/schema";

type ContainerRow = InferSelectModel<typeof containers>;

export class Container implements ContainerRow {
    id: number;
    containerNumber: string;
    priority: number;
    fromDate: string | null;
    toDate: string | null;
    arrived: number;
    jsonData: string | null;
    rawData: string | null;
    createdAt: string;
    deletedAt: string | null;
    lastFetchAt: string | null;

    constructor(data: Partial<Container>) {
        this.id = data.id ?? 0;
        this.containerNumber = data.containerNumber ?? "";
        this.priority = data.priority ?? 0;
        this.fromDate = data.fromDate ?? null;
        this.toDate = data.toDate ?? null;
        this.arrived = data.arrived ?? 0;
        this.jsonData = data.jsonData ?? null;
        this.rawData = data.rawData ?? null;
        this.createdAt = data.createdAt ?? new Date().toISOString();
        this.deletedAt = data.deletedAt ?? null;
        this.lastFetchAt = data.lastFetchAt ?? null;
    }

    // Example: convert server JSON → Container instance
    static fromJson(json: any): Container {
        return new Container({
            id: json.id,
            containerNumber: json.container_number,
            priority: json.priority,
            fromDate: json.from_date,
            toDate: json.to_date,
            arrived: json.arrived,
            jsonData: json.json_data,
            rawData: json.raw_data,
            createdAt: json.created_at,
            deletedAt: json.deleted_at,
            lastFetchAt: json.last_fetch_at,
        });
    }

    // Example: convert to JSON for API requests
    toJson() {
        return {
            id: this.id,
            container_number: this.containerNumber,
            priority: this.priority,
            from_date: this.fromDate,
            to_date: this.toDate,
            arrived: this.arrived,
            json_data: this.jsonData,
            raw_data: this.rawData,
            created_at: this.createdAt,
            deleted_at: this.deletedAt,
            last_fetch_at: this.lastFetchAt,
        };
    }
}