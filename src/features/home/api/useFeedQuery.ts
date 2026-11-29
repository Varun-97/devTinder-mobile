import { useQuery, useQueryClient } from "@tanstack/react-query";
import feedApi from "./feedApi";

const useFeedQuery = () => {
    return useQuery({
        queryKey: ['feed'],
        queryFn: feedApi,
    })
}
export default useFeedQuery