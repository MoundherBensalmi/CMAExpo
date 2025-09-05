import {InferSelectModel} from "drizzle-orm";
import {containers} from "@/db/schema";

type ContainerRow = InferSelectModel<typeof containers>;

export class Container implements ContainerRow {
    id: number;
    containerNumber: string;
    fromDate: string | null;
    toDate: string | null;
    arrived: number;
    jsonData: string | null;
    createdAt: string | null;
    deletedAt: string | null;
    lastFetchAt: string | null;
    lastSyncAt: string | null;

    constructor(data: Partial<Container>) {
        this.id = data.id ?? 0;
        this.containerNumber = data.containerNumber ?? "";
        this.fromDate = data.fromDate ?? null;
        this.toDate = data.toDate ?? null;
        this.arrived = data.arrived ?? 0;
        this.jsonData = data.jsonData ?? null;
        this.createdAt = data.createdAt ?? new Date().toISOString();
        this.deletedAt = data.deletedAt ?? null;
        this.lastFetchAt = data.lastFetchAt ?? null;
        this.lastSyncAt = data.lastSyncAt ?? null;
    }

    static fromRow(row: ContainerRow): Container {
        return new Container(row);
    }

    static fromJson(json: any): Container {
        return new Container({
            id: json.id,
            containerNumber: json.containerNumber,
            fromDate: json.fromDate,
            toDate: json.toDate,
            arrived: json.arrived,
            jsonData: json.jsonData,
            createdAt: json.createdAt,
            deletedAt: json.deletedAt,
            lastFetchAt: json.lastFetchAt,
        });
    }

    toJson() {
        return {
            id: this.id,
            containerNumber: this.containerNumber,
            fromDate: this.fromDate,
            toDate: this.toDate,
            arrived: this.arrived,
            jsonData: this.jsonData,
            createdAt: this.createdAt,
            deletedAt: this.deletedAt,
            lastFetchAt: this.lastFetchAt,
        };
    }
}