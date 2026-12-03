import { useMutation, useQueryClient } from "@tanstack/react-query";
import ignoreApi from "./ignore";

const useIgnoreMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ["ignore"],
        mutationFn: ignoreApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['feed'] });
        },
        onError: (error: any) => {
            console.error('Ignore failed:', error?.response?.data?.message ?? error.message);
        },
    });
};

export default useIgnoreMutation;
