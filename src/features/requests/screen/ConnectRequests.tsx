import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Screen from '../../../layout/Screen'
import Header from '../../../components/Header'
import Button from '../../../components/Button'
import useConnectRequestsQuery from '../api/useConnectRequestsQuery'
import { ConnectionRequestItem } from '../api/requestsApi'
import useReviewRequestMutation from '../api/useReviewRequestMutation'
import useLoadingStore from '../../../store/useLoadingStore'
import { colors } from '../../../theme/colors'
import { vh, vmin } from '../../../utils/dimensions'
import { spacing } from '../../../theme/spacing'
import { fontSize } from '../../../theme/typography'
import { dummyProfileImage } from '../../../contants'

const ConnectRequests = () => {
    const { data, isLoading, isError, refetch, isRefetching } = useConnectRequestsQuery()
    const {
        mutate: reviewRequest,
        isPending: isReviewPending,
        variables: pendingVariables,
    } = useReviewRequestMutation()
    const { setLoading } = useLoadingStore()
    const requests: ConnectionRequestItem[] = data?.data ?? []

    useEffect(() => {
        setLoading(isLoading)
        return () => setLoading(false)
    }, [isLoading, setLoading])

    const handleAccept = (requestId: string) => {
        reviewRequest({ requestId, status: 'accepted' })
    }

    const handleReject = (requestId: string) => {
        reviewRequest({ requestId, status: 'rejected' })
    }

    const renderItem = ({ item }: { item: ConnectionRequestItem }) => {
        const user = item.fromUserId ?? item
        const isCurrentPending = isReviewPending && pendingVariables?.requestId === item._id
        return (
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Image
                        source={{ uri: user?.photoUrl || dummyProfileImage }}
                        style={styles.avatar}
                    />
                    <View style={styles.info}>
                        <Text style={styles.name}>{user?.firstName} {user?.lastName}</Text>
                        {!!user?.about && (
                            <Text style={styles.about} numberOfLines={2}>{user.about}</Text>
                        )}
                    </View>
                </View>
                <View style={styles.actions}>
                    <Button
                        title='Reject'
                        style={[styles.actionButton, styles.rejectButton]}
                        textStyle={{ color: colors.lightRed }}
                        loading={isCurrentPending && pendingVariables?.status === 'rejected'}
                        disabled={isCurrentPending}
                        onPress={() => handleReject(item._id)}
                    />
                    <Button
                        title='Accept'
                        style={[styles.actionButton, styles.acceptButton]}
                        textStyle={{ color: colors.lightMint }}
                        loading={isCurrentPending && pendingVariables?.status === 'accepted'}
                        disabled={isCurrentPending}
                        onPress={() => handleAccept(item._id)}
                    />
                </View>
            </View>
        )
    }

    return (
        <Screen>
            <Header headerText='Requests' />
            <View style={styles.container}>
                {!isLoading && (
                    isError ? (
                        <Text style={styles.emptyText}>Failed to load requests</Text>
                    ) : (
                        <FlatList
                            data={requests}
                            keyExtractor={(item) => item._id}
                            renderItem={renderItem}
                            refreshing={isRefetching}
                            onRefresh={refetch}
                            contentContainerStyle={requests.length === 0 ? styles.emptyContainer : styles.listContent}
                            ListEmptyComponent={
                                <Text style={styles.emptyText}>No requests received</Text>
                            }
                        />
                    )
                )}
            </View>
        </Screen>
    )
}

export default ConnectRequests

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
        backgroundColor: colors.deepNavy,
        borderRadius: vmin(10),
        padding: vmin(12),
        rowGap: spacing.vSm,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: spacing.sm,
    },
    actions: {
        flexDirection: 'row',
        columnGap: spacing.sm,
    },
    actionButton: {
        flex: 1,
        width: 'auto',
        height: vh(40),
        marginBottom: 0,
    },
    acceptButton: {
        backgroundColor: colors.darkTeal,
    },
    rejectButton: {
        backgroundColor: colors.darkMaroon,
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