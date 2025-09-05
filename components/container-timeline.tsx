import {StyleSheet, Text, View} from "react-native";
import {TimelineEntry} from "@/model/container";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import React from "react";

type ContainerTimeLineProps = {
    timeline: TimelineEntry[] | null | undefined;
};

const ContainerTimeline = ({timeline}: ContainerTimeLineProps) => {
    if (!timeline?.length) {
        return null;
    }

    return (
        <View style={styles.container}>
            {timeline.map((entry, index) => (
                <View key={index} style={styles.timelineItem}>
                    <View style={styles.leftSection}>
                        <View
                            style={[
                                styles.iconContainer,
                                entry.active && styles.activeIconContainer,
                            ]}
                        >
                            {entry.active && <MaterialCommunityIcons
                                name="ferry"
                                size={20}
                                color={"#007AFF"}
                            />}
                        </View>
                        {index < timeline.length - 1 && (
                            <View style={styles.connector}/>
                        )}
                    </View>

                    <View
                        style={[
                            styles.contentCard,
                            entry.active && styles.activeCard,
                        ]}
                    >
                        <Text style={styles.location}>{entry.location}</Text>

                        {entry.terminal && (
                            <Text style={styles.terminal}>{entry.terminal}</Text>
                        )}

                        {entry.status && (
                            <Text style={[
                                styles.status,
                                entry.active && styles.activeStatus,
                            ]}>
                                {entry.status}
                            </Text>
                        )}

                        {entry.date && (
                            <Text style={styles.date}>{entry.date}</Text>
                        )}
                    </View>
                </View>
            ))}
        </View>
    );
};

export default ContainerTimeline;

const styles = StyleSheet.create({
    container: {
        paddingTop: 20,
    },
    timelineItem: {
        flexDirection: "row",
        marginBottom: 4,
        position: "relative",
    },
    leftSection: {
        alignItems: "center",
        marginRight: 16,
    },
    contentCard: {
        flex: 1,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
        borderWidth: 1,
        borderColor: "#F1F5F9",
    },
    activeCard: {
        backgroundColor: "#F0F9FF",
        borderColor: "#BFDBFE",
        shadowColor: "#3B82F6",
        shadowOpacity: 0.1,
    },
    timelineIndicator: {
        position: "absolute",
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 24, // Align with card content center
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#F3F4F6",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 2,
        borderColor: "#E5E7EB",
    },
    activeIconContainer: {
        backgroundColor: "#DBEAFE",
        borderColor: "#BFDBFE",
    },
    connector: {
        width: 2,
        flex: 1,
        backgroundColor: "#E5E7EB",
        marginTop: 8,
        minHeight: 12,
    },
    location: {
        fontSize: 16,
        fontWeight: "600",
        color: "#1F2937",
        marginBottom: 4,
        letterSpacing: -0.2,
    },
    terminal: {
        fontSize: 14,
        color: "#6B7280",
        marginBottom: 2,
        fontWeight: "500",
    },
    status: {
        fontSize: 14,
        color: "#4B5563",
        marginBottom: 6,
        fontWeight: "400",
    },
    activeStatus: {
        color: "#1E40AF",
        fontWeight: "500",
    },
    date: {
        fontSize: 12,
        color: "#9CA3AF",
        fontWeight: "400",
        letterSpacing: 0.2,
    },
});