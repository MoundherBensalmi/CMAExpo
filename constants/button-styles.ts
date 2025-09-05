import {StyleSheet} from "react-native";

export const buttonStyles = StyleSheet.create({
    button: {
        width: 200,
        padding: 12,
        backgroundColor: "#007AFF",
        borderRadius: 12, // ✅ fully works
        alignItems: "center",
    },
    text: {
        color: "#fff",
        fontWeight: "bold",
    },
});