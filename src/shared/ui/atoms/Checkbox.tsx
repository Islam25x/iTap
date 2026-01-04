type Props = React.InputHTMLAttributes<HTMLInputElement>;

const Checkbox = (props: Props) => {
    return (
        <input
            type="checkbox"
            {...props}
            className="h-4 w-4 rounded border-gray-300 accent-black cursor-pointer"
        />
    );
};

export default Checkbox;
