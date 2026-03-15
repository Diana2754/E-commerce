export class CartItem {
  constructor(
    public readonly productId: string,
    public quantity: number,
    public readonly price: number,
    public readonly productName: string
  ) {
    if (quantity <= 0) throw new Error("Quantity must be greater than zero");
    if (price < 0) throw new Error("Price cannot be negative");
  }

  get subtotal(): number {
    return this.price * this.quantity;
  }

  increaseQuantity(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be greater than zero");
    this.quantity += amount;
  }

  decreaseQuantity(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be greater than zero");
    if (this.quantity - amount < 0) throw new Error("Cannot reduce quantity below zero");
    this.quantity -= amount;
  }
}