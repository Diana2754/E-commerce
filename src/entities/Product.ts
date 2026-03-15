export class Product {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public price: number,
    public stock: number,
    public readonly createdAt: Date = new Date()
  ) {
    if (price < 0) throw new Error("Price cannot be negative");
    if (stock < 0) throw new Error("Stock cannot be negative");
  }

  reduceStock(quantity: number): void {
    if (quantity <= 0) throw new Error("Quantity must be greater than zero");
    if (this.stock < quantity) throw new Error("Not enough stock");
    this.stock -= quantity;
  }

  restoreStock(quantity: number): void {
    if (quantity <= 0) throw new Error("Quantity must be greater than zero");
    this.stock += quantity;
  }

  hasStock(quantity: number): boolean {
    return this.stock >= quantity;
  }

  updatePrice(newPrice: number): void {
    if (newPrice < 0) throw new Error("Price cannot be negative");
    this.price = newPrice;
  }
}