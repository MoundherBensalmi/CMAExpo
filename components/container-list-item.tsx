import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import {router} from "expo-router";
import {Container} from "@/model/container";
import {datesDifference} from "@/utils/dates";

type ContainerItemProps = {
    container: Container,
    status?: "normal" | "warning";
};

export const ContainerItem: React.FC<ContainerItemProps> = (
    {
        container,
    }
) => {

    if (!container) {
        return <View/>;
    }

    const today = new Date();
    const toDate = container.toDate ? new Date(container.toDate) : today;
    const dateDifference = datesDifference(toDate, today)
    const status = dateDifference > 25 ? "normal" : "warning";

    return (
        <TouchableOpacity
            onPress={() => {
                router.push({
                    pathname: "/[id]",
                    params: {
                        id: container.id,
                    }
                })
            }}
            style={[
                styles.container,
                status === "warning" && styles.warningContainer,
            ]}
        >
            <View style={[
                styles.iconWrapper,
                status === "warning" && styles.warningIconWrapper,
            ]}>
                <MaterialCommunityIcons
                    name="ferry"
                    size={24}
                    color={status === "warning" ? "#bf2323" : "#007AFF"}
                />
            </View>
            <View style={styles.textWrapper}>
                <Text style={styles.title}>{container.containerNumber}</Text>
                {container.toDate &&
                    <Text style={styles.subtitle}>
                        {container.toDate}
                        {"   |   "}
                        <Text style={{
                            color: status === "warning" ? "#bf2323" : "#64748b"
                        }}>
                            {dateDifference} days until arrival
                        </Text>
                    </Text>}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        marginVertical: 4,
        marginHorizontal: 16,
        borderRadius: 16,
        backgroundColor: "#ffffff",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
        borderWidth: 1,
        borderColor: "#f1f5f9",
    },
    warningContainer: {
        backgroundColor: "#fff5f5",
        borderColor: "#ffaaaa",
        shadowColor: "#ba3535",
        shadowOpacity: 0.05,
    },
    iconWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: "#eff6ff",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 14,
    },
    warningIconWrapper: {
        backgroundColor: "#ffe3e3",
    },
    textWrapper: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: "500",
        color: "#0f172a",
        lineHeight: 22,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 14,
        color: "#64748b",
        lineHeight: 20,
    },
});