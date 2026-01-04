import { useState } from "react";
import openEye from '../../../assets/icons/eye.svg'
import closeEye from '../../../assets/icons/close eye.svg'
import Input from "../atoms/Input";
import IconButton from "../atoms/IconButton";

type Props = {
    label: string;
    id?: string;
    error?: string;
    required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>;

const PasswordField = ({
    label,
    error,
    id,
    required,
    ...props
}: Props) => {
    const [show, setShow] = useState(false);
    const inputId = id || props.name;

    return (
        <div>
            <label htmlFor={inputId} className="label">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>

            <div className="relative">
                <Input
                    id="password"
                    type={show ? "text" : "password"}
                    variant="auth"
                    {...props}
                />

                <IconButton
                    aria-label={show ? "Hide password" : "Show password"}
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-2 cursor-pointer"
                >
                    {show ?
                        (<img
                            src={openEye}
                            alt="openEye"
                            className="h-4 w-4"
                        />) :
                        (<img
                            src={closeEye}
                            alt="closeEye"
                            className="h-4 w-4"
                        />)
                    }

                </IconButton>
            </div>

            {error && (
                <p className="text-xs text-red-500">{error}</p>
            )}
        </div>
    );
};

export default PasswordField;
