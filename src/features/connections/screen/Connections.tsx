import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Screen from '../../../layout/Screen'
import Header from '../../../components/Header'
import useConnectionsQuery from '../api/useConnectionsQuery'
import { UserProfile } from '../../../types/userType'
import { colors } from '../../../theme/colors'
import { vh, vmin } from '../../../utils/dimensions'
import { spacing } from '../../../theme/spacing'
import { fontSize } from '../../../theme/typography'
import { dummyProfileImage } from '../../../contants'
import useLoadingStore from '../../../store/useLoadingStore'

const Connections = () => {
    const { data, isLoading, isError, refetch, isRefetching } = useConnectionsQuery()
    const { setLoading } = useLoadingStore()
    const connections: UserProfile[] = data?.data ?? []

    useEffect(() => {
        setLoading(isLoading)
        return () => setLoading(false)
    }, [isLoading, setLoading])

    const renderItem = ({ item }: { item: UserProfile }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: item?.photoUrl || dummyProfileImage }}
                style={styles.avatar}
            />
            <View style={styles.info}>
                <Text style={styles.name}>{item?.firstName} {item?.lastName}</Text>
                {!!item?.about && (
                    <Text style={styles.about} numberOfLines={2}>{item.about}</Text>
                )}
            </View>
        </View>
    )

    return (
        <Screen>
            <Header headerText='Connections' />
            <View style={styles.container}>
                {!isLoading && (
                    isError ? (
                        <Text style={styles.emptyText}>Failed to load connections</Text>
                    ) : (
                        <FlatList
                            data={connections}
                            keyExtractor={(item) => item._id}
                            renderItem={renderItem}
                            refreshing={isRefetching}
                            onRefresh={refetch}
                            contentContainerStyle={connections.length === 0 ? styles.emptyContainer : styles.listContent}
                            ListEmptyComponent={
                                <Text style={styles.emptyText}>No connections found</Text>
                            }
                        />
                    )
                )}
            </View>
        </Screen>
    )
}

export default Connections

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.levender,
        justifyContent: 'center',
    },
    listContent: {
        padding: spacing.md,
        rowGap: spacing.vSm,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: fontSize.regular,
        color: colors.darkBlue,
        textAlign: 'center',
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.deepNavy,
        borderRadius: vmin(10),
        padding: vmin(12),
        columnGap: spacing.sm,
    },
    avatar: {
        width: vh(56),
        height: vh(56),
        borderRadius: vmin(28),
        backgroundColor: colors.bluishWhite,
    },
    info: {
        flex: 1,
        rowGap: vh(4),
    },
    name: {
        fontSize: fontSize.regular,
        fontWeight: 'bold',
        color: colors.levender,
    },
    about: {
        fontSize: fontSize.small,
        color: colors.bluishWhite,
    },
})