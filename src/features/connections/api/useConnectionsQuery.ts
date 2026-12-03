import { useQuery } from "@tanstack/react-query";
import connectionsApi from "./connectionsApi";

const useConnectionsQuery = () => {
    return useQuery({
        queryKey: ['connections'],
        queryFn: connectionsApi,
    })
}

export default useConnectionsQuery
