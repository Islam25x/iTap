import SidebarItem from "./SidebarItem";
import { useLogout } from "../../../features/auth/hooks/useLogout";
import {
    DashboardIcon,
    CompanyIcon,
    ProfilesIcon,
    DepartmentsIcon,
    LeadsIcon,
    MailIcon,
    ProductsIcon,
    HelpIcon,
    SettingsIcon,
    RolesIcon,
    LogoutIcon,
} from "../../../assets/icons";

// menu config
const mainMenu = [
    { label: "Dashboard", icon: DashboardIcon, active: true },
    { label: "Company", icon: CompanyIcon },
    { label: "Profiles", icon: ProfilesIcon },
    { label: "Departments", icon: DepartmentsIcon },
    { label: "Leads", icon: LeadsIcon },
    { label: "E-mail Signature", icon: MailIcon },
    { label: "Products", icon: ProductsIcon },
];

const bottomMenu = [
    { label: "Help Center", icon: HelpIcon },
    { label: "Settings", icon: SettingsIcon },
    { label: "Roles & Permissions", icon: RolesIcon },
];

const Sidebar = () => {
    const { handleLogout, isLoading } = useLogout();

    return (
        <aside className="h-screen bg-white border-r flex flex-col w-20 lg:w-64 transition-all duration-300">
            {/* Logo */}
            <div className="h-16 flex items-center justify-center lg:justify-start px-4 font-bold">
                iTap
            </div>

            {/* Main Menu */}
            <nav className="flex-1 space-y-1 px-2">
                {mainMenu.map((item) => (
                    <SidebarItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        active={item.active}
                    />
                ))}
            </nav>

            {/* Bottom Menu */}
            <div className="px-2 pb-4 space-y-1">
                {bottomMenu.map((item) => (
                    <SidebarItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                    />
                ))}

                {/* Logout */}
                <SidebarItem
                    icon={LogoutIcon}
                    label={isLoading ? "Logging out..." : "Logout"}
                    onClick={handleLogout}
                        />
            </div>
        </aside>
    );
};

export default Sidebar;
