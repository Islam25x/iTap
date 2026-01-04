import { useLogoutMutation } from "../api/authApi";
import { authStorage } from "../../../shared/utils/authStorage";
import { useNavigate } from "react-router-dom";

export const useLogout = () => {
    const [logout, { isLoading }] = useLogoutMutation();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout().unwrap();
        } catch (error) {
            console.warn("Logout API failed");
        } finally {
            authStorage.clear();
            navigate("/");
        }
    };

    return {
        handleLogout,
        isLoading,
    };
};
