import { Alert, Image, StyleSheet, Text, View } from 'react-native'
import React, { useMemo } from 'react'
import { UserProfile } from '../types/userType'
import { vh, vmin, vw } from '../utils/dimensions';
import { colors } from '../theme/colors';
import { dummyProfileImage } from '../contants';
import Button from './Button';
import useFeedStore from '../store/useFeedStore';
import useAcceptIgnore from '../features/home/api/useAcceptIgnore';
import useIntrestedMutation from '../features/home/api/useIntrestedMutation';

interface UserCardProps {
    item: UserProfile;
    index: number
}

const UserCard = ({ item, index }: UserCardProps) => {
    const { setFeed, feed } = useFeedStore()
    // const { acceptRequest } = useAcceptIgnore()
    const { mutate: intrest } = useIntrestedMutation()

    return (
        <View style={[styles.container, {
            zIndex: 10 - index,
            opacity: 1,
            transform: [{ scale: 1 }, { translateY: 0 }]
        }]}>
            <View style={styles.profileStyle}>
                <Image source={{ uri: item?.photoUrl || dummyProfileImage }} style={styles.imageStyle} />
                <View>
                    <Text style={styles.textStyle} >{item?.firstName} {item?.lastName}</Text>
                    <Text style={styles.about} >{item?.about} </Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', columnGap: vmin(20) }}>
                <Button style={[styles.button, { backgroundColor: colors.darkMaroon }]}
                    title='Ignore' textStyle={{ color: colors.lightRed }} onPress={() => {
                        setFeed(feed.slice(1))
                    }} />
                <Button style={styles.button} title='Intrested' textStyle={{ color: colors.lightMint }} onPress={() => intrest(item?._id)} />
            </View>
        </View>
    )
}

export default UserCard

const styles = StyleSheet.create({
    container: {
        minHeight: vh(450),
        width: '90%',
        borderRadius: vmin(10),
        borderWidth: 0.5,
        backgroundColor: colors.deepNavy,
        padding: vmin(16),
        position: 'absolute'
    },
    profileStyle: {
        height: vh(350),
        width: '100%',
        borderRadius: vmin(10),
        rowGap: vmin(10),
    },
    imageStyle: {
        width: '100%',
        height: vh(250),
        borderRadius: vmin(10),
        resizeMode: 'contain'
    },
    textStyle: {
        fontSize: vmin(20),
        fontWeight: 'bold',
        color: colors.levender,
    },
    about: {
        fontSize: vmin(16),
        fontWeight: '400',
        color: colors.levender,
        marginTop: vh(10)
    },
    button: {
        width: vw(100),
        height: vh(60),
        backgroundColor: colors.darkTeal
    }
})