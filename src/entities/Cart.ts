import { CartItem } from "./CartItem";
import { Product } from "./Product";

export class Cart {
  private _items: CartItem[] = [];

  constructor(
    public readonly id: string,
    public readonly userId: string
  ) {}

  get items(): CartItem[] {
    return [...this._items];
  }

  get total(): number {
    return this._items.reduce((sum, item) => sum + item.subtotal, 0);
  }

  get itemCount(): number {
    return this._items.reduce((sum, item) => sum + item.quantity, 0);
  }

  addItem(product: Product, quantity: number): void {
    if (quantity <= 0) throw new Error("Quantity must be greater than zero");
    if (!product.hasStock(quantity)) throw new Error("Not enough stock");

    const existingItem = this._items.find((i) => i.productId === product.id);

    if (existingItem) {
      if (!product.hasStock(existingItem.quantity + quantity)) {
        throw new Error("Not enough stock");
      }
      existingItem.increaseQuantity(quantity);
    } else {
      this._items.push(
        new CartItem(product.id, quantity, product.price, product.name)
      );
    }
  }

  removeItem(productId: string): void {
    const index = this._items.findIndex((i) => i.productId === productId);
    if (index === -1) throw new Error("Item not found in cart");
    this._items.splice(index, 1);
  }

  updateItemQuantity(productId: string, quantity: number, product: Product): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }
    const item = this._items.find((i) => i.productId === productId);
    if (!item) throw new Error("Item not found in cart");
    if (!product.hasStock(quantity)) throw new Error("Not enough stock");
    item.quantity = quantity;
  }

  clear(): void {
    this._items = [];
  }

  isEmpty(): boolean {
    return this._items.length === 0;
  }
}