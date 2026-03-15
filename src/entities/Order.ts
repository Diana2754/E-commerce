import { OrderItem } from "./OrderItem";

export type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export class Order {
  private _status: OrderStatus;

  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly items: OrderItem[],
    public readonly createdAt: Date = new Date()
  ) {
    if (items.length === 0) throw new Error("Order must have at least one item");
    this._status = "PENDING";
  }

  get status(): OrderStatus {
    return this._status;
  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }

  confirm(): void {
    if (this._status !== "PENDING") {
      throw new Error("Only pending orders can be confirmed");
    }
    this._status = "CONFIRMED";
  }

  ship(): void {
    if (this._status !== "CONFIRMED") {
      throw new Error("Only confirmed orders can be shipped");
    }
    this._status = "SHIPPED";
  }

  deliver(): void {
    if (this._status !== "SHIPPED") {
      throw new Error("Only shipped orders can be delivered");
    }
    this._status = "DELIVERED";
  }

  cancel(): void {
    if (this._status === "DELIVERED" || this._status === "SHIPPED") {
      throw new Error("Cannot cancel a shipped or delivered order");
    }
    this._status = "CANCELLED";
  }
}