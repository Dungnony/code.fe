export interface IUser {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export interface IAuthCredentials {
  email: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: IUser;
}
