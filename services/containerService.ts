import {Container} from "@/model/container";
import {db} from "@/db/db";
import {containers} from "@/db/schema";
import {eq} from "drizzle-orm";
import {notInArray} from "drizzle-orm/sql/expressions/conditions";

export const syncContainers = async (containersList: Container[]) => {
    await Promise.all(containersList.map((c) => setContainer(c)));
    const containersIDs = containersList.map((container) => container.id);
    await db.delete(containers).where(notInArray(containers.id, containersIDs))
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