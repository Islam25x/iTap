import type { ReactNode } from "react";
import Sidebar from "../features/dashboard/components/Sidebar";

type DashboardLayoutProps = {
    children: ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />

            <main className="flex-1 overflow-y-auto p-6">
                {children}
            </main>
        </div>
    );
};

export default DashboardLayout;
