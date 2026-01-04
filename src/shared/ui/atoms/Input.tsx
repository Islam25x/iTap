type InputVariant = "default" | "auth";

type InputProps = {
    variant?: InputVariant;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = ({ variant = "default", ...props }: InputProps) => {
    const base =
        "w-full bg-white border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-black";



    const variants = {
        default: "rounded-md py-2",
        auth: "rounded-lg py-3 text-base",
    };

    return (
        <input
            {...props}
            className={`${base} ${variants[variant]}`}
        />
    );
};

export default Input;
