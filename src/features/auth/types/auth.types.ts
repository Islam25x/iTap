export type User = {
    id: number;
    type: "individual" | "business";
    fName: string;
    mName: string | null;
    lName: string;
    email: string;
    email_verified_at: string | null;
    phone_num: string;
    sex: string;
    age: string;
    profile_url_slug: string;
    profile_image: string | null;
    profile_video: string | null;
    profile_animation: string | null;
    bio: string | null;
    profile_language: string | null;
    email_signature: string | null;
    is_super_admin: number;
    created_at: string;
    updated_at: string;
};
export interface LoginRequest {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export type LoginResponse = {
    message: string;
    account_type: string;
    data: User;
    token: string;
};

export type ForgotPasswordRequest = {
    email: string;
};

export type ForgotPasswordResponse = {
    status: string;
    target_email: string;
};
