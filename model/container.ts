import { InferSelectModel } from "drizzle-orm";
import { containers } from "@/db/schema";

type ContainerRow = InferSelectModel<typeof containers>;

export interface TimelineEntry {
    location: string | null;
    terminal: string | null;
    status: string | null;
    date: string | null;
    active: boolean | null;
}

export interface ContainerDetailedData {
    containerNumber: string | null;
    from: {
        location: string | null;
        date: string | null;
    } | null;
    to: {
        location: string | null;
        date: string | null;
    } | null;
    lastStatus: {
        location: string | null;
        status: string | null;
        date: string | null;
    } | null;
    timeline: TimelineEntry[] | null;
    arrived: boolean | null;
}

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
    detailedData: ContainerDetailedData | null;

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

        if (data.jsonData) {
            try {
                this.detailedData = JSON.parse(data.jsonData);
            } catch (e) {
                console.error("Invalid jsonData:", e);
                this.detailedData = null;
            }
        } else {
            this.detailedData = data.detailedData ?? null;
        }
    }

    static fromRow(row: ContainerRow): Container {
        return new Container(row);
    }

    static fromJson(json: any): Container {
        const detailedDataJson = JSON.parse(json.jsonData)

        const detailedData: ContainerDetailedData = {
            containerNumber: detailedDataJson.containerNumber ?? null,
            from: detailedDataJson.from ?? null,
            to: detailedDataJson.to ?? null,
            lastStatus: detailedDataJson.lastStatus ?? null,
            timeline: detailedDataJson.timeline ?? null,
            arrived: detailedDataJson.arrived ?? null,
        };

        return new Container({
            id: json.id ?? 0,
            containerNumber: json.containerNumber ?? "",
            fromDate: json.fromDate ?? null,
            toDate: json.toDate ?? null,
            arrived: json.arrived ? 1 : 0,
            jsonData: json.jsonData ?? null,
            createdAt: json.createdAt ?? new Date().toISOString(),
            deletedAt: json.deletedAt ?? null,
            lastFetchAt: json.lastFetchAt ?? null,
            detailedData: detailedData,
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
            detailedData: this.detailedData,
        };
    }
}