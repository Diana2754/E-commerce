import { OrderRepository } from "../../repositories/OrderRepository";
import { Order } from "../../entities/Order";
import { OrderItem } from "../../entities/OrderItem";
import { v4 as uuid } from "uuid";

export class CreateOrder {
  constructor(private orderRepository: OrderRepository) {}

  async execute(userId: string, items: OrderItem[]) {
    const order = new Order(uuid(), userId, items);

    await this.orderRepository.save(order);

    return order;
  }
}