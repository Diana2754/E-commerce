import { User } from "../entities/User";

export interface AuthService {
  generateToken(user: User): string;
  verifyToken(token: string): { userId: string; role: string } | null;
}