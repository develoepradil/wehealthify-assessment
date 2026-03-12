export interface AuthPayload {
    userId: string;
    clinicId: string;
}

export interface LoginResult {
    token: string;
    user: LoginResultUser;
}

export interface LoginResultUser {
    id: string;
    username: string;
    clinicId: string;
}
