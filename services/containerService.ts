import {Container} from "@/model/container";
import {db} from "@/db/db";
import {containers} from "@/db/schema";
import {eq} from "drizzle-orm";

export const syncContainers = async (containers: Container[]) => {
    await Promise.all(containers.map((c) => setContainer(c)));
}

export const setContainer = async (container: Container) => {
    const now = new Date().toISOString()
    ;
    const selectedContainer = await db.select().from(containers)
        .where(eq(containers.id, container.id));

    if (selectedContainer.length > 0) {
        await db
            .update(containers)
            .set({
                containerNumber: container.containerNumber,
                fromDate: container.fromDate,
                toDate: container.toDate,
                arrived: container.arrived,
                jsonData: container.jsonData,
                deletedAt: container.deletedAt,
                lastFetchAt: now,
            })
            .where(eq(containers.id, container.id));
    } else {
        await db.insert(containers).values({
            id: container.id,
            containerNumber: container.containerNumber,
            fromDate: container.fromDate,
            toDate: container.toDate,
            arrived: container.arrived,
            jsonData: container.jsonData,
            createdAt: now,
            deletedAt: container.deletedAt,
            lastFetchAt: now,
        });
    }
}

export const getContainers = async (): Promise<Container[]> => {
    const rows = await db.select().from(containers);
    return rows.map((row) => Container.fromRow(row));
}