import React from "react";

type IconButtonProps = {
    "aria-label": string; 
    size?: "sm" | "md";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const IconButton = ({
    size = "md",
    className = "",
    ...props
}: IconButtonProps) => {
    const base =
        "inline-flex items-center justify-center rounded-md transition focus:outline-none disabled:opacity-50";

    const sizes = {
        sm: "h-6 w-6 text-sm",
        md: "h-8 w-8 text-base",
    };

    return (
        <button
            type="button"
            {...props}
            className={`${base} ${sizes[size]} ${className}`}
        />
    );
};

export default IconButton;
