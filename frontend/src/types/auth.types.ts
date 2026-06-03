export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface LegacyLoginResponse {
  usuario: {
    id?: string;
    _id?: string;
    nombre?: string;
    name?: string;
    email: string;
    rol?: string;
    role?: string;
  };
  token: string;
}

export type AuthLoginPayload = LoginResponse | LegacyLoginResponse;

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (data: AuthLoginPayload) => void;
  logout: () => void;
}
