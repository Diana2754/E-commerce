import { ProductRepository } from "../../repositories/ProductRepository";
import { Product } from "../../entities/Product";
import { v4 as uuid } from "uuid";

export class CreateProduct {
  constructor(private productRepository: ProductRepository) {}

  async execute(name: string, price: number, stock: number) {
    const product = new Product(uuid(), name, price, stock);

    await this.productRepository.save(product);

    return product;
  }
}