import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schemas/login.schema";
import type { LoginFormValues } from "../schemas/login.schema";
import { useLogin } from "../hooks/useLogin";
import FormField from "../../../shared/ui/molecules/FormField";
import PasswordField from "../../../shared/ui/molecules/PasswordField";
import CheckboxField from "../../../shared/ui/molecules/CheckboxField";
import TextLink from "../../../shared/ui/atoms/TextLink";
import Button from "../../../shared/ui/atoms/Button";

const LoginForm = () => {
    const { handleLogin, isLoading, error } = useLogin();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });
    const onSubmit = async (data: LoginFormValues) => {
        await handleLogin(data);
        navigate("/dashboard");
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField
                label="Email address"
                placeholder="admin@company.com"
                required
                id="email"
                variant="auth"
                error={errors.email?.message}
                {...register("email")}
            />

            <PasswordField
                label="Password"
                id="password"
                placeholder="Enter your password"
                required
                error={errors.password?.message}
                {...register("password")}
            />

            <div className="flex items-center justify-between">
                <CheckboxField
                    label="Remember me"
                    {...register("rememberMe")}
                />
                <TextLink to="/forgot-password">
                    Forgot password?
                </TextLink>
            </div>

            <Button type="submit" isLoading={isLoading} aria-busy={isLoading} variant="auth" size="lg">
                Sign in
            </Button>
            {error && (
                <p className="text-sm text-red-500 text-center">
                    Invalid email or password
                </p>
            )}
        </form>
    );
};

export default LoginForm;
