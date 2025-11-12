export interface UserData {
    username: string;
    email: string;
    password: string;
    token?: string;
}

export interface UserRO {
    user: UserData;
}
