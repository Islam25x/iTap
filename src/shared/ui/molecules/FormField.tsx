import Input from "../atoms/Input";

type Props = {
    label: string;
    id?: string;
    required?: boolean;
    error?: string;
    variant?: "default" | "auth";
} & React.InputHTMLAttributes<HTMLInputElement>;

const FormField = ({
    label,
    id,
    required,
    error,
    variant = "default",
    ...props
}: Props) => {
    const inputId = id || props.name;

    return (
        <div>
            <label
                htmlFor={inputId}
                className="mb-2 block text-sm font-medium text-gray-700"
            >
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>

            <Input
                id={inputId}
                variant={variant}
                {...props}
            />

            {error && (
                <p className="mt-1 text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};

export default FormField;

