import React from "react";

type ButtonVariant = "default" | "auth";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    isLoading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
    variant = "default",
    size = "md",
    isLoading = false,
    disabled,
    children,
    ...props
}: ButtonProps) => {
    const base =
        "inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

    const variants = {
        default:
            "bg-blue-600 text-white hover:bg-blue-700",

        auth:
            "bg-black mt-8 w-full text-white rounded-full \
            hover:bg-gray-900 hover:-translate-y-0.5 hover:shadow-lg",
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-base",
    };

    return (
        <button
            {...props}
            disabled={disabled || isLoading}
            className={`${base} ${variants[variant]} ${sizes[size]}`}
        >
            {isLoading ? "Loading..." : children}
        </button>
    );
};

export default Button;
