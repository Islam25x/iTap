import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../schemas/forgotPassword.schema";
import type { ForgotPasswordValues } from "../schemas/forgotPassword.schema";
import { useForgotPassword } from "../hooks/useForgotPassword";
import FormField from "../../../shared/ui/molecules/FormField";
import Button from "../../../shared/ui/atoms/Button";
import TextLink from "../../../shared/ui/atoms/TextLink";

const ForgotPasswordForm = () => {
    const {
        handleForgotPassword,
        isLoading,
        isSuccess,
        data,
        error,
    } = useForgotPassword();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordValues>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (values: ForgotPasswordValues) => {
        await handleForgotPassword(values.email);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <>
                <FormField
                    label="Email address"
                    placeholder="Enter your email"
                    required
                    variant="auth"
                    error={errors.email?.message}
                    {...register("email")}
                />

                <Button
                    type="submit"
                    variant="auth"
                    size="lg"
                    isLoading={isLoading}
                >
                    Send reset link
                </Button>

                {error && (
                    <p className="text-center text-red-500 text-sm">
                        Something went wrong. Please try again.
                    </p>
                )}
            </>

            {isSuccess && (
                <p className="text-center mt-4 text-green-600 text-sm">
                    {data?.status}
                </p>
            )}

            <div className="pt-4">
                Return to{" "}
                <TextLink to="/" className="text-orange-500">
                    sign in
                </TextLink>
            </div>
        </form>
    );
};

export default ForgotPasswordForm;
