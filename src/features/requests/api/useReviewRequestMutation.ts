import { useMutation, useQueryClient } from "@tanstack/react-query";
import reviewRequestApi, { ReviewRequestVariables } from "./reviewRequestApi";

const useReviewRequestMutation = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationKey: ['reviewRequest'],
        mutationFn: (variables: ReviewRequestVariables) => reviewRequestApi(variables),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({ queryKey: ['requestsReceived'] })
            if (variables.status === 'accepted') {
                queryClient.invalidateQueries({ queryKey: ['connections'] })
            }
        },
        onError: (error: any) => {
            console.error('Request review failed:', error?.response?.data?.message ?? error.message)
        },
    })
}

export default useReviewRequestMutation
