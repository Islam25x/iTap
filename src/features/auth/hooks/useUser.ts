import { useGetUserQuery } from "../api/authApi";
import { authStorage } from "../../../shared/utils/authStorage";

export const useUser = () => {
    const { data, isLoading, error } = useGetUserQuery(undefined, {
        skip: !authStorage.getToken(),
    });

    if (data) {
        authStorage.setUser(data);
    }

    return {
        user: data,
        isLoading,
        error,
    };
};
