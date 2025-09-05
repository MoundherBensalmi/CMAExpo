import {
    ActivityIndicator,
    Animated,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {useCallback, useEffect, useRef, useState} from "react";
import {Container} from "@/model/container";
import api from "@/utils/api";
import {ContainerItem} from "@/components/container-list-item";
import {CollapsingHeader, HEADER_MAX_HEIGHT} from "@/components/main-header";
import {getContainers, syncContainers} from "@/services/containerService";
import {buttonStyles} from "@/constants/button-styles";
import {AddContainerModal} from "@/components/add-container-modal";

const HomeScreen = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [containers, setContainers] = useState<Container[]>([]);
    const scrollY = useRef(new Animated.Value(0)).current;

    const [addContainerModalOpen, setAddContainerModalOpen] = useState(false);

    const getDBContainers = async () => {
        try {
            const dbContainers = await getContainers();
            setContainers(dbContainers)
        } catch (error) {
            console.log(error);
            setError("Error getting containers")
        } finally {
            setIsLoading(false);
        }
    }

    const fetchContainers = useCallback(async (): Promise<Container[]> => {
        // await new Promise(resolve => setTimeout(resolve, 1000));
        return await api.get("/containers")
            .then((res) => {
                return res.data.containers.map((container: any) => {
                    return Container.fromJson(container);
                });
            })
            .catch((error) => {
                console.log(error);
                throw error;
            });
    }, [])

    const init = useCallback(() => {
        setIsLoading(true);
        fetchContainers().then((fetchedContainers: Container[]) => {
            setContainers(fetchedContainers);
            setIsLoading(false);
            syncContainers(fetchedContainers).then();
        }).catch((_) => {
            getDBContainers().then()
        })
    }, [fetchContainers])

    useEffect(() => {
        init()
    }, [init])

    const onRefresh = () => {
        setIsRefreshing(true);
        fetchContainers()
            .then((fetchedContainers: Container[]) => {
                setContainers(fetchedContainers);
                syncContainers(fetchedContainers).then();
            })
            .catch((error) => {
                console.log(error);
                getDBContainers().then()
            })
            .finally(() => {
                setIsRefreshing(false);
            })
    }

    const renderContainerItem = ({item}: { item: Container }) => {
        return (
            <View>
                <ContainerItem container={item} status="normal"/>
            </View>
        );
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#007AFF"/>
                <Text style={styles.text}>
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
                        setError(null);
                        fetchContainers().then();
                    }}>
                        <Text style={styles.retryText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.screenContainer}>
            <CollapsingHeader
                scrollY={scrollY}
                title="Containers"
                subtitle="GBOne Product"
            />

            <FlatList
                data={[...containers, ...containers, ...containers, ...containers, ...containers, ...containers,]}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                renderItem={renderContainerItem}
                scrollEventThrottle={16}
                ItemSeparatorComponent={() => <View style={{height: 2}}/>}
                ListHeaderComponent={() => {
                    return (
                        <View style={{
                            marginBottom: 20,
                            paddingHorizontal: 20
                        }}>
                            <TouchableOpacity
                                style={buttonStyles.button}
                                activeOpacity={0.8}
                                onPress={() => setAddContainerModalOpen(true)}
                            >
                                <Text style={buttonStyles.text}>Add Container</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }}
                onScroll={Animated.event(
                    [{nativeEvent: {contentOffset: {y: scrollY}}}],
                    {useNativeDriver: false}
                )}
                contentContainerStyle={{
                    paddingTop: HEADER_MAX_HEIGHT,
                    paddingBottom: 20,
                }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={onRefresh}
                        colors={["#007AFF"]}
                        progressViewOffset={HEADER_MAX_HEIGHT}
                    />
                }
            />

            <AddContainerModal
                open={addContainerModalOpen}
                setOpen={setAddContainerModalOpen}
                onSuccess={onRefresh}
            />
        </SafeAreaView>
    )
}

export default HomeScreen;

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#f5f5f5'
    },
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
    },
    text: {
        marginTop: 10,
        fontSize: 18,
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
});