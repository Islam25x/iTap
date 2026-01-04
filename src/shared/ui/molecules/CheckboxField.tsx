import Checkbox from "../atoms/Checkbox";

type Props = {
    label: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const CheckboxField = ({ label, ...props }: Props) => {
    return (
        <label className="flex items-center gap-2 text-sm text-gray-700">
            <Checkbox {...props} />
            {label}
        </label>
    );
};

export default CheckboxField;
