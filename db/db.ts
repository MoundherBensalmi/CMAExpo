import * as SQLite from "expo-sqlite";
import { drizzle } from "drizzle-orm/expo-sqlite";

const expoDb = SQLite.openDatabaseSync("db.db", {
    // enableChangeListener: true,
    useNewConnection: true,
});

export const db = drizzle(expoDb);
