import React, {useState} from "react";
import {Modal, View, TextInput, StyleSheet, TouchableOpacity, Text} from "react-native";
import {buttonStyles} from "@/constants/button-styles";
import api from "@/utils/api";

type AddContainerModalProps = {
    open: boolean;
    setOpen: (value: boolean) => void;
    onSuccess: () => void;
};

export const AddContainerModal = ({open, setOpen, onSuccess}: AddContainerModalProps) => {
    const [text, setText] = useState("");

    const handleSave = () => {
        console.log("Container number:", text);
        api.post(`/containers/${text}`)
            .then(() => {
                alert("Container added successfully");
                setText("")
                setOpen(false);
                onSuccess()
            })
            .catch((err) => {
                console.log(err.response?.data?.error);
                const errorMessage = err.response?.data?.error || "You can not add this container";
                alert(errorMessage);
            })
    };

    return (
        <Modal
            animationType="none"
            transparent
            visible={open}
            onRequestClose={() => setOpen(false)}
        >
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <TextInput
                        style={styles.input}
                        placeholder="Enter container number"
                        value={text}
                        onChangeText={setText}
                    />
                    <View style={styles.buttons}>
                        <TouchableOpacity
                            style={{
                                ...buttonStyles.button,
                                width: 100,
                                backgroundColor: "transparent",
                            }}
                            onPress={() => setOpen(false)}
                        >
                            <Text style={{
                                ...buttonStyles.text,
                                color: "black"
                            }}>
                                Cancel
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={{
                                ...buttonStyles.button,
                                width: 100,
                            }}
                            onPress={handleSave}
                        >
                            <Text style={buttonStyles.text}>Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.2)",
    },
    modal: {
        width: "90%",
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 30,
        borderRadius: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 15,
        marginBottom: 30,
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "flex-end"
    },
});
