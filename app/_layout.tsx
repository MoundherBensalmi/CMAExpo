import {DefaultTheme, ThemeProvider} from "@react-navigation/native";
import {Stack} from "expo-router";
import {StatusBar} from "expo-status-bar";
import "react-native-reanimated";
import {SafeAreaProvider} from "react-native-safe-area-context";
import {useEffect} from "react";
import * as SplashScreen from "expo-splash-screen";

import migrations from "../drizzle/migrations";
import {useMigrations} from "drizzle-orm/expo-sqlite/migrator";
import {db} from "@/db/db";

SplashScreen.preventAutoHideAsync().then();

export default function RootLayout() {
    const {success, error} = useMigrations(db, migrations);

    useEffect(() => {
        if (success) {
            SplashScreen.hideAsync().then();
        }
        if (error) {
            console.error("Migration failed:", error);
            SplashScreen.hideAsync().then();
        }
    }, [success, error]);

    if (!success) {
        return null;
    }

    return (
        <ThemeProvider value={DefaultTheme}>
            <SafeAreaProvider>
                <Stack>
                    <Stack.Screen name="index" options={{headerShown: false}}/>
                    <Stack.Screen name="[id]" options={{headerShown: false}}/>
                </Stack>
                <StatusBar style="auto"/>
            </SafeAreaProvider>
        </ThemeProvider>
    );
}
