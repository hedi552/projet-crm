import jwt_decode from 'jwt-decode';

type JwtPayload = {
  sub: string;
  username: string;
  role: string;
  exp: number;
};

export function getUserFromToken(): JwtPayload | null {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    return jwt_decode<JwtPayload>(token);
  } catch {
    return null;
  }
}
