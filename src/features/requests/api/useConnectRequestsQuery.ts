import { useQuery } from "@tanstack/react-query";
import requestsApi from "./requestsApi";

const useConnectRequestsQuery = () => {
    return useQuery({
        queryKey: ['requestsReceived'],
        queryFn: requestsApi,
    })
}

export default useConnectRequestsQuery
