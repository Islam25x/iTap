import logo from "../assets/icons/logo.svg";
import authBg from '../assets/images/auth bg.png'
import avatar1 from "../assets/images/avatar-1.png";
import avatar2 from "../assets/images/avatar-2.png";
import avatar3 from "../assets/images/avatar-3.png";
import avatar4 from "../assets/images/avatar-4.png";

type AuthLayoutProps = {
    children: React.ReactNode;
    title?: string;
};

const AuthLayout = ({ children, title }: AuthLayoutProps) => {
    const avatars = [avatar1, avatar2, avatar3, avatar4];
    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
            {/* Left */}
            <div className="flex items-center justify-center px-6">
                <div className="w-full max-w-md space-y-6">

                    {/* Header */}
                    <div className="space-y-5">
                        <img
                            src={logo}
                            alt="Logo"
                            className="h-17 w-17 p-2 bg-black rounded-full"
                        />

                        {title && (
                            <h1 className="text-4xl font-bold">
                                {title}
                            </h1>
                        )}
                    </div>

                    {children}
                </div>
            </div>

            {/* Right */}
            <div
                className="
                            relative
                            hidden md:flex
                            items-center
                            justify-center
                            text-white
                            bg-cover
                            bg-center
                        "
                style={{ backgroundImage: `url(${authBg})` }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#081323] opacity-90" />

                {/* Content */}
                <div className="relative z-10 max-w-2xl text-center space-y-6 px-10">
                    <h2 className="text-5xl font-bold leading-tight">
                        Welcome to iTap.qa
                    </h2>

                    <p className="text-gray-200 text-lg">
                        يساعدك iTab في بناء انطباع احترافي لا يُنسى، عبر بطاقات أعمال رقمية عالية الجودة، ومدعومة بتحليلات دقيقة لأداء فريقك
                    </p>

                    <div className="flex items-center justify-center gap-2 pt-4">
                        <div className="flex -space-x-3">
                            {avatars.map((avatar, index) => (
                                <img
                                    key={index}
                                    src={avatar}
                                    alt="User avatar"
                                    className="h-13 w-13 rounded-full "
                                />
                            ))}
                        </div>

                        <span className="ml-2 text-sm text-gray-300">
                            More than 17k people joined us, it's your turn
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
