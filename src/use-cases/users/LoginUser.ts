import { UserRepository } from "../../repositories/UserRepository";
import { PasswordHasher } from "../../services/PasswordHasher";
import { AuthService } from "../../services/AuthService";

interface LoginUserInput {
  email: string;
  password: string;
}

interface LoginUserOutput {
  token: string;
  userId: string;
  role: string;
}

export class LoginUser {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly authService: AuthService
  ) {}

  async execute({ email, password }: LoginUserInput): Promise<LoginUserOutput> {
    const user = await this.userRepository.findByEmail(email.toLowerCase());

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const passwordMatch = await this.passwordHasher.compare(password, user.password);

    if (!passwordMatch) {
      throw new Error("Invalid credentials");
    }

    const token = this.authService.generateToken(user);

    return { token, userId: user.id, role: user.role };
  }
}