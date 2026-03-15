import { v4 as uuid } from "uuid";
import { UserRepository } from "../../repositories/UserRepository";
import { PasswordHasher } from "../../services/PasswordHasher";
import { User, UserRole } from "../../entities/User";

interface RegisterUserInput {
  email: string;
  password: string;
  role?: UserRole;
}

export class RegisterUser {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher
  ) {}

  async execute({ email, password, role = "CUSTOMER" }: RegisterUserInput): Promise<User> {
    if (!email || !email.includes("@")) {
      throw new Error("Invalid email");
    }

    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters");
    }

    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      throw new Error("User already exists");
    }

    const hashedPassword = await this.passwordHasher.hash(password);
    const user = new User(uuid(), email.toLowerCase(), hashedPassword, role);

    await this.userRepository.save(user);

    return user;
  }
}