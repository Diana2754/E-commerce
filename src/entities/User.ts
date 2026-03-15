export type UserRole = "ADMIN" | "CUSTOMER";

export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public password: string,
    public role: UserRole,
    public readonly createdAt: Date = new Date()
  ) {}

  isAdmin(): boolean {
    return this.role === "ADMIN";
  }

  isCustomer(): boolean {
    return this.role === "CUSTOMER";
  }
}