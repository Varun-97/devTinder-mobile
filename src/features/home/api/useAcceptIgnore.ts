import { useQueryClient } from "@tanstack/react-query";
import acceptApi from "./accept";

const useAcceptIgnore = () => {
    const queryClient = useQueryClient();
    const acceptRequest = async (_id: string) => {
        const data = await queryClient.fetchQuery({
            queryKey: ['feed', _id],
            queryFn: () => acceptApi(_id)
        })
        return data
    }
    return acceptRequest
}
export default useAcceptIgnore