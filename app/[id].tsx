import {ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useLocalSearchParams} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import React, {useCallback, useEffect, useState} from "react";
import {Container} from "@/model/container";
import {datesDifference, formatFullDate} from "@/utils/dates";
import {db} from "@/db/db";
import {containers} from "@/db/schema";
import {eq} from "drizzle-orm";
import ContainerTimeline from "@/components/container-timeline";

const ContainerDetailsScreen = () => {
    const {id} = useLocalSearchParams<{ id: string }>();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [container, setContainer] = useState<Container>();

    const init = useCallback(async () => {
        setLoading(true);
        setError("");

        const dbContainer = await db
            .select()
            .from(containers)
            .where(
                eq(containers.id, parseInt(id))
            )

        if (dbContainer.length > 0) {
            setContainer(Container.fromJson(dbContainer[0]));
        } else {
            setError("Container Not Found");
        }

        setLoading(false);

        // api.get(`/containers/${id}`)
        //     .then((response) => {
        //         setContainer(Container.fromJson(response.data));
        //     })
        //     .catch((error) => {
        //         console.log(error);
        //         const errorMessage = error?.data?.error || "Could not get this container data";
        //         setError(errorMessage);
        //     })
        //     .finally(() => {
        //         setLoading(false);
        //     })
    }, [id])

    useEffect(() => {
        init().then()
    }, [init])

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#007AFF"/>
                <Text style={{
                    marginTop: 10,
                    fontSize: 18,
                }}>
                    Loading...
                </Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <View style={styles.errorCard}>
                    <Text style={styles.errorText}>{error}</Text>
                    <TouchableOpacity style={styles.retryBtn} onPress={() => {
                        setError("");
                        init().then();
                    }}>
                        <Text style={styles.retryText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    if (container) {
        console.log(container);
        const dateDifference = datesDifference(container.toDate ? new Date(container.toDate) : new Date(), new Date())
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.headerContainer}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Container Details</Text>
                        <Text style={{
                            ...styles.containerNumber,
                            color: container.arrived === 1 ? "rgba(81,193,66,1)" : dateDifference > 25 ? "#3b82f6" : "#b00020"
                        }}>
                            {container.containerNumber}
                        </Text>

                        <View style={{
                            height: 1,
                            backgroundColor: "#ccc",
                            marginVertical: 10
                        }}/>

                        <Text style={{fontSize: 13, marginBottom: 5}}>
                            {container.detailedData?.from?.location} - {container.detailedData?.from?.date && formatFullDate(container.detailedData?.from?.date)}
                        </Text>
                        <Text style={{fontSize: 13}}>
                            {container.detailedData?.to?.location} - {container.detailedData?.to?.date && formatFullDate(container.detailedData?.to?.date)}
                        </Text>

                        {(container.arrived === 0 || (container.toDate && new Date(container.toDate) > new Date())) ? (
                            <View
                                style={{
                                    width: "100%",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    backgroundColor: dateDifference > 25 ? "rgba(0,122,255,0.5)" : "#ffaaaa",
                                    marginTop: 20,
                                    paddingVertical: 10,
                                    borderRadius: 8,

                                }}
                            >
                                <Text>Days until arrival: {dateDifference}</Text>
                            </View>
                        ) : (
                            <View
                                style={{
                                    width: "100%",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    backgroundColor: "rgba(81,193,66,0.5)",
                                    marginTop: 20,
                                    paddingVertical: 10,
                                    borderRadius: 8,

                                }}
                            >
                                <Text style={{fontSize: 14, fontWeight: "bold"}}>Arrived</Text>
                            </View>
                        )}
                    </View>
                </View>

                <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                    <ContainerTimeline
                        timeline={container.detailedData?.timeline}
                    />
                </ScrollView>

            </SafeAreaView>
        )
    }
}
export default ContainerDetailsScreen;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f8fafc",
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    scrollView: {
        flex: 1,
        marginTop: 5,
        paddingHorizontal: 20,
    },
    headerContainer: {
        marginTop: 10,
        flexDirection: "row",
        justifyContent: "center",
    },
    header: {
        width: "95%",
        padding: 20,
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#f1f5f9",
        borderRadius: 8,
        elevation: 1,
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
    },
    errorCard: {
        backgroundColor: "#ffe5e5",
        padding: 20,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowOffset: {width: 0, height: 2},
        shadowRadius: 5,
        elevation: 3,
        alignItems: "center",
    },
    errorText: {
        color: "#b00020",
        fontSize: 16,
        marginBottom: 10,
        textAlign: "center",
    },
    retryBtn: {
        backgroundColor: "#007AFF",
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    retryText: {
        color: "#fff",
        fontSize: 16,
    },
})