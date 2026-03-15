export class OrderItem {
  constructor(
    public readonly productId: string,
    public readonly productName: string,
    public readonly quantity: number,
    public readonly price: number
  ) {}

  get subtotal(): number {
    return this.price * this.quantity;
  }
}