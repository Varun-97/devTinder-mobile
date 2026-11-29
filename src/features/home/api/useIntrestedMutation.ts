import { useMutation, useQueryClient } from "@tanstack/react-query";
import intrestedApi from "./intrested";

const useIntrestedMutation = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationKey: ["intrest"],
        mutationFn: intrestedApi,
        onSuccess: () => {
            console.log("calling")
            queryClient.invalidateQueries({ queryKey: ['feed'] })
        }
    })
}
export default useIntrestedMutation