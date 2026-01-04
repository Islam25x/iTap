import { useLoginMutation } from "../api/authApi";
import { authStorage } from "../../../shared/utils/authStorage";

type LoginData = {
    email: string;
    password: string;
    rememberMe?: boolean;
};

export const useLogin = () => {
    const [login, { isLoading, error }] = useLoginMutation();

    const handleLogin = async (data: LoginData) => {
        const res = await login(data).unwrap();

        authStorage.setToken(res.token);


        return res;
    };

    return {
        handleLogin,
        isLoading,
        error,
    };
};
