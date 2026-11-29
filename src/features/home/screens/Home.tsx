import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import Screen from '../../../layout/Screen'
import { vh, vmin } from '../../../utils/dimensions'
import Header from '../../../components/Header'
import useInitData from '../api/useInitData'
import { colors } from '../../../theme/colors'
import UserCard from '../../../components/UserCard'
import useFeedQuery from '../api/useFeedQuery'
import { UserProfile } from '../../../types/userType'
import useFeedStore from '../../../store/useFeedStore'

const Home = () => {
    useInitData()
    const { data } = useFeedQuery()
    const { feed, setFeed } = useFeedStore()
    useEffect(() => {
        if (data?.data) {
            setFeed(data.data)
        }
    }, [data?.data])

    return (
        <Screen>
            <Header headerText='Feed' showLogoutIcon />
            <View style={styles.container}>
                {feed.length === 0 ? (
                    <Text style={styles.emptyText}>No more profiles to show</Text>
                ) : (
                    feed.map((item: UserProfile, index: number) => (
                        <UserCard key={item._id} item={item} index={index} />
                    ))
                )}
            </View>
        </Screen>
    )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: vmin(15),
        backgroundColor: colors.levender
    },
    card: {
        flex: 1,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: "#E8E8E8",
        justifyContent: "center",
        height: 10
    },
    text: {
        textAlign: "center",
        fontSize: vmin(20),
    },
    emptyText: {
        fontSize: vmin(16),
        color: colors.darkBlue,
        marginBottom: vh(12),
    },
})