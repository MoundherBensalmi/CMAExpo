import {ScrollView, StyleSheet, Text, View} from "react-native";
import {useLocalSearchParams} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import React from "react";

const ContainerDetailsScreen = () => {
    const {id} = useLocalSearchParams<{ id: string }>();
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Container Details</Text>
                    <Text style={styles.containerNumber}>
                        {id}
                    </Text>
                </View>
                <Text>{id}</Text>
            </ScrollView>
        </SafeAreaView>
    )
}
export default ContainerDetailsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f8fafc",
    },
    scrollView: {
        flex: 1,
    },
    header: {
        padding: 20,
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#f1f5f9",
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#0f172a",
        marginBottom: 4,
    },
    containerNumber: {
        fontSize: 18,
        color: "#3b82f6",
        fontWeight: "600",
    }
})