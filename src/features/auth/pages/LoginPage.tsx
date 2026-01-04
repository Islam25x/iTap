import AuthLayout from "../../../layouts/AuthLayout";
import LoginForm from "../components/LoginForm";

const LoginPage = () => {
    return (
        <AuthLayout title="Sign in">
            <LoginForm />
        </AuthLayout>
    );
};

export default LoginPage;
