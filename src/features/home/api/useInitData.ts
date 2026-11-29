import { useEffect } from "react"
import useFeedQuery from "./useFeedQuery"
import useProfileFetch from "./useProfileFetch"
import { useProfileStore } from "../../../store/useProfileStore"
import useFeedStore from "../../../store/useFeedStore"
import useLoadingStore from "../../../store/useLoadingStore"

const useInitData = () => {
    const getProfileData = useProfileFetch()
    const { setProfile } = useProfileStore()

    const { setLoading } = useLoadingStore()

    const initData = async () => {
        setLoading(true)
        try {
            const [resolvedProfile] = await Promise.allSettled([
                getProfileData(),
            ])
            if (resolvedProfile.status === 'fulfilled') {
                setProfile(resolvedProfile.value.user)
            }
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        initData()
    }, [])

}

export default useInitData