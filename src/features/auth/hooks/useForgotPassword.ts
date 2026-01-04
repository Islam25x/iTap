import { useForgotPasswordMutation } from "../api/authApi";

export const useForgotPassword = () => {
    const [
        forgotPassword,
        { isLoading, error, isSuccess, data },
    ] = useForgotPasswordMutation();

    const handleForgotPassword = async (email: string) => {
        const res = await forgotPassword({ email }).unwrap();
        return res;
    };

    return {
        handleForgotPassword,
        isLoading,
        error,
        isSuccess,
        data,
    };
};
