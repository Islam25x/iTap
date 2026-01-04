type SidebarItemProps = {
    icon: string;
    label: string;
    active?: boolean;
    onClick?: () => void;
};

const SidebarItem = ({
    icon,
    label,
    active,
    onClick,
}: SidebarItemProps) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`
        w-full text-left
        flex items-center gap-3 px-4 py-2 rounded-lg
        transition-colors cursor-pointer
        ${active ? "bg-gray-100 text-black" : "text-gray-600 hover:bg-gray-50"}
      `}
        >
            <img
                src={icon}
                alt={label}
                className={`w-5 h-5 ${active ? "opacity-100" : "opacity-60"}`}
            />

            <span className="hidden lg:inline text-sm font-medium">
                {label}
            </span>
        </button>
    );
};

export default SidebarItem;
